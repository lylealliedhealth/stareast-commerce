# Stareast Commerce API

## Description
Simple REST API for an e-commerce checkout flow using JavaScript and Express.  
The API uses JWT for authentication and keeps all data in memory.

## Installation
```bash
npm install
```

## How to Run
```bash
npm start
```

Server default URL: `http://localhost:3000`

Swagger UI: `http://localhost:3000/docs`

## Rules
- The API has 4 business endpoints: `login`, `register`, `checkout`, and `healthcheck`.
- Checkout accepts only `cash` or `credit_card`.
- Cash payment gives `10%` discount.
- Only authenticated users can do checkout.
- Everything runs in memory (no database).

## Data Already Existent
### Users
- `alice@example.com` / `alice123`
- `bob@example.com` / `bob123`
- `charlie@example.com` / `charlie123`

### Products
- `id: 1` - `T-Shirt` - `50`
- `id: 2` - `Sneakers` - `120`
- `id: 3` - `Backpack` - `80`

## How to Use the Rest API

### 1) Healthcheck
`GET /healthcheck`

Example:
```bash
curl http://localhost:3000/healthcheck
```

### 2) Register
`POST /register`

Example:
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"john123"}'
```

### 3) Login
`POST /login`

Example:
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"alice123"}'
```

### 4) Checkout (Authenticated)
`POST /checkout`

Use the JWT token from login:
```bash
curl -X POST http://localhost:3000/checkout \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "paymentMethod":"cash",
    "items":[
      {"productId":1,"quantity":2},
      {"productId":3,"quantity":1}
    ]
  }'
```

> `paymentMethod` must be `cash` or `credit_card`.
