# SimpleStore Server

A professional e-commerce backend API built with Node.js, Express, and MongoDB.

## Features

-   🔐 JWT Authentication
-   🛍️ Product Management
-   📦 Order Processing
-   👥 User Management
-   📊 Analytics Dashboard
-   🔒 Security Middleware
-   📝 Request Logging
-   ⚡ Serverless Ready (Vercel)

## Quick Start

### Local Development

1. Clone the repository

```bash
git clone https://github.com/azmarifdev/simplestore-server.git
cd simplestore-server
```

2. Install dependencies

```bash
npm install
```

3. Set up environment variables

```bash
cp .env.example .env
# Edit .env with your configurations
```

4. Start development server

```bash
npm run dev
```

### Production Deployment

#### Deploy to Vercel

1. Install Vercel CLI

```bash
npm i -g vercel
```

2. Deploy

```bash
vercel --prod
```

3. Set environment variables in Vercel dashboard:
    - `MONGODB_URI`
    - `JWT_SECRET`
    - `NODE_ENV=production`

## API Endpoints

### Authentication

-   `POST /api/auth/register` - Register new user
-   `POST /api/auth/login` - User login
-   `POST /api/auth/admin/login` - Admin login
-   `GET /api/auth/verify` - Verify token

### Products

-   `GET /api/products` - Get all products
-   `GET /api/products/:id` - Get product by ID
-   `POST /api/products` - Create product (Admin)
-   `PUT /api/products/:id` - Update product (Admin)
-   `DELETE /api/products/:id` - Delete product (Admin)

### Orders

-   `GET /api/orders` - Get all orders (Admin)
-   `GET /api/orders/:id` - Get order by ID
-   `POST /api/orders` - Create order
-   `PUT /api/orders/:id` - Update order status

### Users

-   `GET /api/users` - Get all users (Admin)
-   `GET /api/users/:id` - Get user by ID
-   `PUT /api/users/:id` - Update user
-   `DELETE /api/users/:id` - Delete user

### Analytics

-   `GET /api/analytics/dashboard` - Dashboard stats
-   `GET /api/analytics/sales` - Sales analytics
-   `GET /api/analytics/products` - Product analytics
-   `GET /api/analytics/users` - User analytics

## Environment Variables

| Variable      | Description                          | Required |
| ------------- | ------------------------------------ | -------- |
| `MONGODB_URI` | MongoDB connection string            | Yes      |
| `JWT_SECRET`  | JWT secret key                       | Yes      |
| `NODE_ENV`    | Environment (development/production) | No       |
| `PORT`        | Server port                          | No       |

## Project Structure

```
├── api/
│   └── index.js          # Vercel serverless entry point
├── config/
│   ├── database.js       # Database configuration
│   └── index.js          # App configuration
├── middleware/
│   ├── auth.js           # Authentication middleware
│   ├── errorHandler.js   # Error handling
│   └── security.js       # Security middleware
├── models/
│   ├── User.js           # User model
│   ├── Product.js        # Product model
│   └── Order.js          # Order model
├── routes/
│   ├── auth.js           # Authentication routes
│   ├── products.js       # Product routes
│   ├── orders.js         # Order routes
│   ├── users.js          # User routes
│   └── analytics.js      # Analytics routes
├── utils/
│   └── logger.js         # Logging utility
├── server.js             # Express server (local development)
├── vercel.json           # Vercel configuration
└── package.json
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
