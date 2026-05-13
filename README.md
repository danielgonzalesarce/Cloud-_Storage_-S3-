# Cloud Storage S3

Aplicación web para subir, listar y eliminar imágenes en Amazon S3 usando presigned URLs.

## Estructura

- `backend/`: servidor Node.js con Express y AWS SDK v3.
- `frontend/`: página HTML y JavaScript que usa el backend para obtener presigned URLs.

## Configuración

1. Copia `backend/.env.example` a `backend/.env`.
2. Rellena las credenciales de AWS y el nombre del bucket.
3. Asegúrate de que el bucket exista y tenga CORS correcto.

## Ignorar credenciales

El archivo `backend/.env` no debe subirse a Git. El repositorio contiene solo `backend/.env.example` como guía.

## Comandos

Desde `backend/`:

```bash
npm install
npm start
```

Luego abre `frontend/index.html` en el navegador o sirve el frontend desde un servidor local.
