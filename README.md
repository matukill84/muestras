# Backend Node.js + SQLite API

1. Instalar dependencias:
npm install express cors body-parser sqlite3 qrcode

2. Crear la base de datos:
node init_db.js

3. Ejecutar servidor:
node server.js

# Endpoints
- GET /api/muestras
- GET /api/muestras/:id
- POST /api/muestras
- PUT /api/muestras/:id
- GET /api/muestras/:id/qr
