
# ClientDesk - Backend API

Backend API for ClientDesk built using Node.js, Express.js and MongoDB.

## API Routes

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### User Profile Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/profile` | Get user profile |
| PUT | `/api/user/profile` | Update user profile |
| DELETE | `/api/user/profile` | Delete user profile |

## Authentication

Protected routes require a valid JWT token.

**Authorization Header:**

```http
Authorization: Bearer <your_token>
```

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JSON Web Token (JWT)
