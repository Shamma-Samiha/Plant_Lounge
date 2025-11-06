# Plant Shop (Django + React)

A modern plant ecommerce application built with Django REST Framework backend and React frontend with Material-UI.

## Features

- 🌿 **Product Catalog** - Browse products with categories and image galleries
- 🛒 **Shopping Cart** - Add items to cart and checkout to create orders
- 🔐 **Authentication** - User registration, login, logout, and profile management
- 📊 **Admin Dashboard** - Stock updates, monthly sales tracking, and customer analytics
- 🎨 **Theme Toggle** - Dark/light mode with persistent preferences
- 📱 **Responsive UI** - Mobile-friendly design with Material-UI components

## Tech Stack

### Backend
- **Django 5.2.6** - Web framework
- **Django REST Framework** - API development
- **SQLite** - Database (development)

### Frontend
- **React 19.1.1** - UI library
- **Material-UI (MUI) 7.3.2** - Component library
- **React Router 7.9.1** - Routing
- **Webpack 5** - Module bundler
- **Babel** - JavaScript compiler

## Prerequisites

- Python 3.12+ 
- Node.js 18+
- npm

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd plant_shop
```

### 2. Set up Python environment

```bash
# Create virtual environment (recommended)
python -m venv .venv

# Activate virtual environment
# On Windows (PowerShell):
.\.venv\Scripts\Activate.ps1
# On Windows (CMD):
.venv\Scripts\activate.bat
# On macOS/Linux:
source .venv/bin/activate

# Install Python dependencies
pip install django djangorestframework
```

### 3. Set up database

```bash
# Run migrations
python manage.py migrate

# (Optional) Create superuser for admin access
python manage.py createsuperuser
```

### 4. Set up frontend

```bash
# Navigate to frontend directory
cd frontend

# Install Node.js dependencies
npm install

# Build frontend for production (or use dev mode)
npm run build
```

## Running the Application

### Development Mode

You need to run two servers simultaneously:

**Terminal 1 - Django Backend:**
```bash
python manage.py runserver
```
The Django server will run on `http://localhost:8000`

**Terminal 2 - Frontend Development (Webpack Watch):**
```bash
cd frontend
npm run dev
```
This runs webpack in watch mode, automatically rebuilding when you change frontend files.

### Production Build

For production, build the frontend first:
```bash
cd frontend
npm run build
cd ..
python manage.py runserver
```

## Default Data

The application includes seed migrations that automatically create:
- Product categories
- 4 sample products
- At least 23 placeholder images per product (using Picsum)

## API Endpoints

### Authentication (Session-based)
- `POST /api/auth/register` - Register new user
  ```json
  { "username": "user", "email": "user@example.com", "password": "pass" }
  ```
- `POST /api/auth/login` - Login user
  ```json
  { "username": "user", "password": "pass" }
  ```
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user profile
- `PATCH /api/auth/me` - Update user profile

### Products & Categories
- `GET /api/products` - List all products
- `GET /api/products/<slug>` - Get product details
- `GET /api/categories` - List all categories
- `GET /api/categories/<slug>/products` - Get products by category

### Orders
- `POST /api/orders` - Create new order (authentication required)

### Admin Endpoints (Staff only)
- `GET /api/admin/stats` - Get admin statistics
- `POST /api/admin/stock-update` - Update product stock
  ```json
  { "product_id": 1, "delta": 10 }
  ```

## Admin Access

To make a user an admin:
1. Create a superuser: `python manage.py createsuperuser`
2. Or via Django shell: Set `user.is_staff = True` for an existing user
3. Access admin panel at: `http://localhost:8000/admin/`

## Project Structure

```
plant_shop/
├── api/                    # Django app (models, serializers, views, urls)
│   ├── migrations/         # Database migrations
│   ├── models.py           # Data models
│   ├── serializers.py      # API serializers
│   ├── views.py            # API views
│   └── urls.py             # API URL routing
├── frontend/               # React application
│   ├── src/                # React source code
│   │   ├── components/     # React components
│   │   └── index.js        # Entry point
│   ├── static/             # Static files (CSS, built JS)
│   ├── templates/          # Django templates
│   ├── webpack.config.js   # Webpack configuration
│   └── package.json        # Node.js dependencies
├── plant_shop/             # Django project settings
│   ├── settings.py         # Django settings
│   ├── urls.py             # Main URL configuration
│   └── wsgi.py             # WSGI configuration
├── assets/                 # Project assets (images, etc.)
├── manage.py               # Django management script
├── db.sqlite3              # SQLite database (gitignored)
└── README.md               # This file
```

## Frontend Development

The frontend uses Webpack for bundling:

- **Development mode** (watch): `npm run dev` - Auto-rebuilds on file changes
- **Production build**: `npm run build` - Optimized production build

Built files are output to `frontend/static/frontend/` and served by Django.

## Theming

The application includes a theme toggle feature:
- Toggle button in the navbar (sun/moon icon)
- Theme preference is saved in browser localStorage
- Supports both dark and light modes

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).



