# Sistema de Inventario

Aplicación sencilla para gestionar productos (crear, listar, buscar, editar y eliminar).

- **Backend:** Node.js + Express + TypeScript
- **Base de datos:** PostgreSQL
- **Frontend:** React + TypeScript (Vite) + Tailwind CSS
- **Contenedores:** Docker y Docker Compose

## Requisitos
Node.js 18+, PostgreSQL 14+ y Git.

## Opción A: con Docker (recomendada)
```bash
docker compose up -d --build
```
- App: http://localhost:8081
- API: http://localhost:3001/api/productos
- PostgreSQL: localhost:5434 (usuario `postgres`, contraseña `12345`, base `inventario`)

La tabla y los datos de ejemplo se cargan solos la primera vez. Para apagar: `docker compose down` (añade `-v` para borrar los datos).

## Opción B: instalación manual
```bash
# 1. Crear la base de datos
psql -U postgres -c "CREATE DATABASE inventario;"

# 2. Backend
cd backend
npm install
cp .env.example .env      # edita .env con tu contraseña de PostgreSQL
npm run db:init -- --seed # crea la tabla y carga datos de ejemplo
npm run dev               # API en http://localhost:3001

# 3. Frontend (otra terminal)
cd frontend
npm install
npm run dev               # App en http://localhost:5173
```

## API
| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/productos?q=texto | Lista (con búsqueda opcional) |
| GET | /api/productos/:id | Detalle |
| POST | /api/productos | Crear |
| PUT | /api/productos/:id | Actualizar |
| DELETE | /api/productos/:id | Eliminar |

Los scripts SQL están en `database/`.
