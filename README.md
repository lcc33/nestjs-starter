# NestJS Backend Starter 🍞
> Opinionated NestJS backend template by Kindra Studio
> Pre-wired with Prisma, PostgreSQL, JWT Auth, Google OAuth, and Rate Limiting

---

## Stack

| Layer | Tech |
|---|---|
| Framework | NestJS |
| Database | PostgreSQL (via Prisma) |
| Auth | JWT (access + refresh) + Google OAuth |
| Validation | class-validator + class-transformer |
| Rate Limiting | @nestjs/throttler |
| Config | @nestjs/config (.env) |

---

## Project Structure

```
src/
├── auth/
│   ├── dto/            # RegisterDto, LoginDto, RefreshTokenDto
│   ├── guards/         # JwtAuthGuard, GoogleAuthGuard
│   ├── strategies/     # jwt.strategy.ts, google.strategy.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── prisma/
│   ├── prisma.service.ts
│   └── prisma.module.ts
├── common/
│   └── decorators/
│       └── get-user.decorator.ts
├── app.module.ts
└── main.ts
prisma/
└── schema.prisma
```

---

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd nestjs-starter
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
# Then edit .env with your actual values
```

### 3. Set up the database

```bash
# Push schema to your database and generate Prisma client
npm run db:push

# Or use migrations (recommended for production)
npm run db:migrate
```

### 4. Run the server

```bash
# Development (with hot reload)
npm run start:dev

# Production
npm run build
npm run start:prod
```

Server starts at: `http://localhost:3000/api/v1`

---

## API Routes

### Auth
| Method | Route | Auth Required | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | No | Register with email + password |
| POST | `/api/v1/auth/login` | No | Login, returns tokens |
| POST | `/api/v1/auth/refresh` | No | Get new access token |
| GET | `/api/v1/auth/google` | No | Redirect to Google login |
| GET | `/api/v1/auth/google/callback` | No | Google OAuth callback |
| GET | `/api/v1/auth/me` | Yes | Get current user |

### Users
| Method | Route | Auth Required | Description |
|---|---|---|---|
| GET | `/api/v1/users` | Yes | List all users |
| GET | `/api/v1/users/profile` | Yes | Get your own profile |
| GET | `/api/v1/users/:id` | Yes | Get user by ID |
| PATCH | `/api/v1/users/profile` | Yes | Update your profile |
| DELETE | `/api/v1/users/:id` | Yes | Delete a user |

---

## How to Use JWT Auth in a Request

```bash
# 1. Register or login to get tokens
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "you@example.com", "password": "yourpassword"}'

# Response:
# { "accessToken": "...", "refreshToken": "..." }

# 2. Use the access token in protected requests
curl http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer <your_access_token>"
```

---

## Protecting a Route

```typescript
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';

@Get('something-private')
@UseGuards(JwtAuthGuard)
doSomething(@GetUser() user: any) {
  // user is the full user object from the database
  return user;
}
```

---

## Switching Databases

Open `prisma/schema.prisma` and change the provider:

```prisma
datasource db {
  provider = "postgresql"  // change to: "mysql" | "sqlite" | "mongodb"
  url      = env("DATABASE_URL")
}
```

Then update `DATABASE_URL` in your `.env` and run:

```bash
npm run db:push
```

That's it. Your application code stays the same.

---

## Rate Limiting

Rate limiting is applied globally. Default: **100 requests per 60 seconds** per IP.

To override on a specific route:

```typescript
import { Throttle, SkipThrottle } from '@nestjs/throttler';

// Custom limit for this route
@Throttle({ default: { ttl: 60000, limit: 5 } })
@Post('login')
login() { ... }

// Skip rate limiting for this route
@SkipThrottle()
@Get('health')
health() { ... }
```

---

## Environment Variables Reference

| Variable | Description |
|---|---|
| `PORT` | Server port (default: 3000) |
| `DATABASE_URL` | Prisma database connection string |
| `JWT_ACCESS_SECRET` | Secret for signing access tokens |
| `JWT_REFRESH_SECRET` | Secret for signing refresh tokens |
| `JWT_ACCESS_EXPIRES_IN` | Access token expiry (e.g. `15m`) |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiry (e.g. `7d`) |
| `GOOGLE_CLIENT_ID` | From Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | From Google Cloud Console |
| `GOOGLE_CALLBACK_URL` | Must match Google Console setting |
| `THROTTLE_TTL` | Rate limit window in ms |
| `THROTTLE_LIMIT` | Max requests per window |

---

## Roadmap (things to add to your specific project)

- [ ] Email verification
- [ ] Password reset flow
- [ ] Store refresh tokens in DB (for revocation)
- [ ] Role-based access control (RBAC) guard
- [ ] File uploads (Cloudinary / S3)
- [ ] Swagger/OpenAPI docs (`@nestjs/swagger`)
- [ ] Docker + docker-compose setup
- [ ] CI/CD pipeline

---

*Built by Kindra Studio — use it, break it, make it yours.*
