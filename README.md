# CEMS authentication API

A small Node.js and Express backend with PostgreSQL storage for email and a hashed password. There is no frontend in this project.

## Requirements

- Node.js 18 or newer
- PostgreSQL

## Setup

1. Create a PostgreSQL database, for example `cems_db`. In pgAdmin, expand **Servers → PostgreSQL 19**, right-click **Databases**, choose **Create → Database…**, enter `cems_db` as the database name, then click **Save**.
2. Copy `.env.example` to `.env` and update `DATABASE_URL` with your PostgreSQL username, password, host, port, and database name. For a local install with the default `postgres` user and port, it looks like:

   ```env
   DATABASE_URL=postgresql://postgres:YOUR_POSTGRES_PASSWORD@localhost:5432/cems_db
   ```

   Replace `YOUR_POSTGRES_PASSWORD` with the password for your PostgreSQL server. If the password contains URL-special characters, URL-encode them.
3. Install dependencies and start the API:

   ```sh
   npm install
   npm start
   ```

The `users` table is created automatically when the server starts successfully. You do not need to create it manually. To view it in pgAdmin, right-click **Databases → cems_db → Schemas → public → Tables** and choose **Refresh**. The table stores `email` and `password_hash`; the original password is never stored. Keep `.env` private.

If you want to create the table manually instead, open **Tools → Query Tool** while connected to `cems_db`, then run:

```sql
CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## API endpoints

### Register

`POST /api/auth/register`

```json
{
  "email": "person@example.com",
  "password": "example-password-123"
}
```

Returns `201` with the new user id, email, and creation time. Passwords must be 8–72 characters. Duplicate email returns `409`.

### Login

`POST /api/auth/login`

Uses the same JSON body. Returns `200` with the user id and email when credentials match, or `401` otherwise. This starter endpoint verifies credentials but does not issue a session or token.

### Health check

`GET /api/health`

Checks that the API can reach PostgreSQL.

## Try the API

After starting the server, use Postman or curl:

```sh
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"person@example.com","password":"example-password-123"}'
```

Then test login with `POST http://localhost:3000/api/auth/login` and the same JSON body. Inspect stored rows in PostgreSQL with:

```sql
SELECT id, email, password_hash, created_at FROM users;
```
