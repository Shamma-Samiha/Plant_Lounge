# Leaf Lounge (Django + React)

A simple plant ecommerce app built with Django REST Framework and a React (webpack) frontend.

## Features
- Product catalog with categories and image galleries
- Cart and checkout creating `Order`s
- Authentication (register, login, logout, profile edit)
- Admin dashboard: stock updates, monthly sales, unique customers
- Theme toggle (dark/light) and responsive UI

## Quick Start

Prereqs: Python 3.12+, Node 18+, npm

```bash
# 1) Create and activate venv (optional but recommended)
python -m venv .venv
. .venv/Scripts/Activate.ps1   # PowerShell on Windows

# 2) Install server deps
python -m pip install django djangorestframework

# 3) Migrate and seed sample data
cd music_controller
python manage.py migrate

# 4) Build frontend
cd frontend
npm install
npm run build
cd ..

# 5) Run the dev server
python manage.py runserver
```

Visit:
- App: http://localhost:8000
- Contact page: `/contact`
- Admin dashboard (requires staff): `/admin`

## Default Data
A seed migration creates categories and 4 sample products. Another migration seeds at least 23 placeholder images per product using picsum.

## Authentication
Endpoints (session-based):
- `POST /api/auth/register` { username, email, password }
- `POST /api/auth/login` { username, password }
- `POST /api/auth/logout`
- `GET/PATCH /api/auth/me`

To make a user admin, mark `is_staff=True` in Django admin (`python manage.py createsuperuser`) or via the shell.

## API Overview
- `GET /api/products`
- `GET /api/products/<slug>`
- `GET /api/categories`
- `GET /api/categories/<slug>/products`
- `POST /api/orders` (auth required)
- Admin-only:
  - `GET /api/admin/stats`
  - `POST /api/admin/stock-update` { product_id, delta }

## Frontend
- Built with webpack located at `music_controller/frontend`
- Dev: `npm run dev` (watch)
- Prod build: `npm run build`

## Theming
- Toggle in the navbar (sun/moon icon)
- Preference is persisted in localStorage

## Common Issues
- 403 on `/api/auth/me` when logged out is expected (handled in UI)
- If the page doesn’t scroll, ensure `frontend/static/css/index.css` is in place (we use `min-height: 100vh` and no fixed root containers)

## Project Structure
```
E:\\Tune-Lounge
└─ music_controller
   ├─ api              # Django app (models, serializers, views, urls, migrations)
   ├─ frontend         # React app (webpack, src, static, templates)
   ├─ music_controller # Django project settings/urls
   └─ manage.py
```

## License
MIT (for placeholder purposes). Replace with your preferred license.