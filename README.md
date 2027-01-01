# ITACHI Library — Backend

RESTful API for the ITACHI Library platform, powered by Laravel and MySQL.

## Overview

ITACHI Library Backend provides authentication, book management, category management, favorites, and user profile functionality.

## Technologies

- PHP
- Laravel
- MySQL
- Laravel Sanctum
- REST API
- Composer

## Features

- User registration and login
- Token-based authentication
- User profile management
- Book CRUD operations
- Book categories
- Book search and filtering
- Book cover image upload
- PDF book upload
- Favorite books
- Admin-only book management
- API authentication and authorization

## Requirements

- PHP 8.2+
- Composer
- MySQL
- Laravel-compatible web server

## Installation

Clone the repository:

```bash
git clone YOUR_BACKEND_REPOSITORY_URL
cd backend
```

Install dependencies:

```bash
composer install
```

Create environment file:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

## Database Configuration

Configure your `.env` file:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=LibaryAPI
DB_USERNAME=root
DB_PASSWORD=
```

Create the database in MySQL before running migrations.

## Run Migrations

```bash
php artisan migrate
```

## Storage Configuration

```bash
php artisan storage:link
```

## Start Development Server

```bash
php artisan serve
```

API URL:

http://127.0.0.1:8000

## API

The backend exposes REST API endpoints for:

- Authentication
- Books
- Categories
- Favorites
- User profiles

All protected endpoints require valid authentication.

## Authentication

Authentication is handled using Laravel Sanctum.

## License

MIT License.
