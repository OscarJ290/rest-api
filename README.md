# Task Manager REST API

A demo REST API built with Node.js and Express. It covers JWT authentication, input validation on task creation, and rate limiting. Tasks and users live in memory, so every change is lost when the server restarts.

Built by **Oscar J. Villa García**.

## Quick Start

```powershell
git clone https://github.com/oscarj290/rest-api.git
cd rest-api
npm install
npm start
```

The server listens on `http://localhost:3000` unless the `PORT` environment variable is set. For development, `npm run dev` runs the server with `nodemon`, which restarts it when files change.

With the server running, open a second PowerShell window to log in and call a protected endpoint with the token:

```powershell
$body = @{ username = "admin"; password = "admin123" } | ConvertTo-Json
$login = Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/auth/login" -ContentType "application/json" -Body $body
$headers = @{ Authorization = "Bearer $($login.token)" }
Invoke-RestMethod -Uri "http://localhost:3000/api/tasks?status=pending" -Headers $headers
```

## Demo Credentials

Two users are hardcoded in the source:

| Username | Password |
|----------|----------|
| `admin` | `admin123` |
| `user` | `user123` |

Tokens expire after 24 hours. Both users can call the same endpoints: the token carries a role, but no route checks it.

If the `JWT_SECRET` environment variable is not defined, the server signs tokens with a default value written in the source code.

These credentials and the default secret exist only for the demo. Do not use them in a real deployment.

## Endpoints

| Method | Endpoint | Token required | Description |
|--------|----------|----------------|-------------|
| GET | `/health` | No | Health check with server uptime |
| GET | `/docs` | No | Swagger UI page |
| POST | `/api/auth/login` | No | Get a JWT |
| GET | `/api/auth/me` | Yes | Show the user data in the token |
| GET | `/api/tasks` | Yes | List tasks, with optional `?status` and `?priority` filters |
| GET | `/api/tasks/:id` | Yes | Get one task |
| POST | `/api/tasks` | Yes | Create a task |
| PUT | `/api/tasks/:id` | Yes | Update a task |
| DELETE | `/api/tasks/:id` | Yes | Delete a task |

Protected endpoints expect the header `Authorization: Bearer <token>`.

The two filters match exact values and can be combined, for example `/api/tasks?status=pending&priority=medium`.

## Validation

`POST /api/tasks` validates these fields:

| Field | Rule | Default |
|-------|------|---------|
| `title` | Required and not empty | None |
| `status` | Optional: `pending`, `in-progress` or `done` | `pending` |
| `priority` | Optional: `low`, `medium` or `high` | `medium` |

Surrounding spaces are trimmed from `title` after the empty check, so a title made only of spaces is accepted and saved as an empty string.

`PUT /api/tasks/:id` does not validate the request body. Any fields sent are merged into the task, including invalid values for `status` or `priority`. Only the task `id` is protected from changes.

The `GET`, `PUT` and `DELETE` routes that take an `:id` require it to be an integer.

## API Docs

Swagger UI is served at `/docs`, but it currently shows no endpoints because the route files have no OpenAPI annotations.

## Rate Limit

Each IP address can make 100 requests every 15 minutes. The limit applies to all routes. Further requests receive status `429`.

## Tech Stack

Node.js, Express, JSON Web Tokens, Swagger UI, Helmet, CORS, `morgan`, `express-validator` and `express-rate-limit`.

## License

[MIT](LICENSE)
