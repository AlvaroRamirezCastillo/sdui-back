# SDUI Backend

Backend Node.js con Express para recibir y guardar metadata Server Driven UI.

## Ejecutar

```bash
npm install
npm start
```

El servidor utiliza el puerto `3000`. Puede configurarse con la variable `PORT`.

## Endpoints

- `POST /api/metadata`: valida y reemplaza `storage/metadata.json`.
- `GET /api/metadata`: devuelve la metadata almacenada.
- `GET /health`: comprueba el estado del servidor.

Ejemplo:

```bash
curl -X POST http://localhost:3000/api/metadata \
  -H 'Content-Type: application/json' \
  --data-binary @storage/metadata.json
```
