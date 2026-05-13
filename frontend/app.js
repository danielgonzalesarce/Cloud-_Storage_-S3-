const API = 'http://localhost:3000';
const MAX_SIZE_MB = 5;
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];

document.getElementById('uploadBtn').addEventListener('click', async () => {
    const file = document.getElementById('file').files[0];
    if (!file) return alert('Selecciona un archivo');

    if (!ALLOWED.includes(file.type))
        return alert('Tipo no permitido');
    if (file.size > MAX_SIZE_MB * 1024 * 1024)
        return alert('Archivo demasiado grande');

    // 1) Pedir presigned URL al backend
    const res = await fetch(`${API}/api/upload-url`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            filename: file.name,
            contentType: file.type,
            sizeBytes: file.size
        })
    });
    const { uploadUrl } = await res.json();

    // 2) PUT directo a S3 (el navegador habla con S3, no con el backend)
    const uploadRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
            'Content-Type': file.type,
            'x-amz-server-side-encryption': 'AES256'
        },
        body: file
    });

    if (!uploadRes.ok) {
        const errorText = await uploadRes.text();
        document.getElementById('status').textContent = `Error en S3: ${uploadRes.status}`;
        console.error('Upload error:', errorText);
        return;
    }

    document.getElementById('status').textContent = 'Subida completa';
    loadGallery();
});

async function loadGallery() {
    try {
        const res = await fetch(`${API}/api/images`);
        if (!res.ok) {
            const errorText = await res.text();
            document.getElementById('status').textContent = 'Error al cargar galería';
            console.error('Gallery error:', errorText);
            return;
        }
        const items = await res.json();
        const gallery = document.getElementById('gallery');
        gallery.innerHTML = items.map(i =>
            `<div class="card">
                <img src="${i.url}" alt="">
                <button onclick="del('${i.key}')">Eliminar</button>
            </div>`
        ).join('');
    } catch (err) {
        document.getElementById('status').textContent = 'Error al cargar galería';
        console.error('Gallery exception:', err);
    }
}

async function del(key) {
    if (!confirm('Eliminar?')) return;
    await fetch(`${API}/api/images?key=${encodeURIComponent(key)}`, { method: 'DELETE' });
    loadGallery();
}

loadGallery();