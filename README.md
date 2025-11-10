# Order Management System

A full-stack order management application built with React, Node.js, Express, and PostgreSQL.

The entire application runs with Docker Compose - no manual installation of Node.js or PostgreSQL required.

## Features

- JWT-based user authentication
- Three order types: In Store, Delivery, and Curbside
- Order creation, viewing, and search functionality
- Responsive design with Ant Design components

## Architecture

```
Weel/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── assets/
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   └── package.json
├── docker/
├── docker-compose.yml
└── README.md
```

## Tech Stack

**Frontend:** React 18, Vite, Ant Design, React Router, Axios

**Backend:** Node.js, Express, PostgreSQL, JWT, bcryptjs

**Infrastructure:** Docker, Docker Compose

## Prerequisites

- Docker Desktop ([download](https://www.docker.com/products/docker-desktop/))
- Git

## Getting Started

Clone and start the application:

```bash
git clone <repository-url>
cd Weel
docker-compose up
```

Docker Compose will build the images, create the database, and start all services automatically.

Access the application:

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- pgAdmin: http://localhost:5050

Login with the demo account:

- Email: demo@weel.com
- Password: password123

To run in the background: `docker-compose up -d`

To view logs: `docker-compose logs -f`

## How It Works

After logging in, you'll see a two-column interface:

- Left: List of all orders with search by ID
- Right: Order creation form or detail view

Select an order type (In Store, Delivery, or Curbside), fill in the required fields, and submit. Each order type has specific required fields based on the pickup method.

## API Endpoints

### Authentication

- `POST /auth/login` - User login
- `GET /me` - Get current user

### Orders

- `POST /orders` - Create order
- `GET /orders` - List orders
- `GET /orders/:id` - Get order by ID
- `PUT /orders/:id` - Update order

## Database Schema

Two main tables: `users` and `orders`. Orders are linked to users via foreign key, with fields for different order types (in-store pickup datetime, delivery address/datetime, curbside car plate/datetime).

## Security

- JWT tokens for authentication (1 hour expiration)
- Bcrypt password hashing
- Protected API routes
- Automatic logout on token expiration

## Commands

Stop the application:

```bash
docker-compose down
```

Stop and remove all data:

```bash
docker-compose down -v
```

Rebuild after code changes:

```bash
docker-compose up --build
```

## Configuration

All environment variables are configured in `docker-compose.yml`. The `.env` files in this repository contain the same demo credentials for local development without Docker.

For production deployment, change the database password and JWT secret in `docker-compose.yml`.

Current demo credentials:

- Database: weel_user / weel_password
- Demo user: demo@weel.com / password123

## Troubleshooting

If containers fail to start, run `docker-compose down` and try again.

If the backend can't connect to the database, check that PostgreSQL is healthy with `docker-compose ps`.
