# Elevvo Backend Track: Express + TypeScript API

A REST API I built during my backend internship at Elevvo (August 2026).

## Features

- **Login:** `POST /api/auth/login` checks the bcrypt-hashed password and returns a JWT that is valid for 1 hour.
- **Rate limiting on login:** 5 attempts per IP every 15 minutes.
- **Protected routes** that need an `Authorization: Bearer <token>` header:
  - `GET /api/users`
  - `GET /api/profile/:id`
  - `GET /api/health`
- **Database:** PostgreSQL through Prisma, with models for users (USER and ADMIN roles), products, orders and order items.
- **Middleware:** request logging, JSON body parsing, and a CORS allowlist.
- **Tests:** Jest and Supertest tests for the user controller.
- **`src/monitor.ts`:** a fault-tolerant monitor that checks several endpoints in parallel with `Promise.allSettled`, so one failing endpoint doesn't stop the others.
- **`server.js`:** my first task, a raw Node.js HTTP server with JSON routing, a health check and 404 handling.

## Project structure

```
src/
├── server.ts            # Express app and routes
├── routes/              # AuthRoutes, UserRoutes
├── controllers/         # AuthController, UserController
├── middleware/          # authenticateToken, requestLogger
├── lib/prismaClient.ts  # shared Prisma client
└── monitor.ts           # async endpoint monitor
Prisma/
├── schema.prisma        # database models
└── seed.ts              # creates a demo user
tests/                   # Jest + Supertest
```

## Run it

1. Install the packages:
   ```
   npm install
   ```
2. Create a `.env` file:
   ```
   DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/elevvo
   JWT_SECRET=any-long-random-string
   ```
3. Create the tables and the demo user:
   ```
   npx prisma migrate dev
   npx ts-node Prisma/seed.ts
   ```
4. Start the server (it runs on http://localhost:3000):
   ```
   npx ts-node src/server.ts
   ```
5. Run the tests:
   ```
   npm test
   ```
