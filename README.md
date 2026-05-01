# 🔗 Task Manager REST API — Portfolio Project

Production-ready REST API with Node.js, Express, JWT auth, input validation, rate limiting, and Swagger docs.

Built by **Oscar J. Villa García** · [ojviga@gmail.com](mailto:ojviga@gmail.com)

---

## 🚀 Quick Start

```bash
git clone https://github.com/oscarjvilla290/rest-api.git
cd rest-api && npm install && npm run dev
```

Open **http://localhost:3000/docs** for interactive API docs.

---

## 📡 Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Get JWT token |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/health` | Health check |

---

## 🛠️ Tech Stack

**Node.js** · **Express** · **JWT** · **Swagger** · **Helmet** · **express-validator**

---

## 📄 License

MIT
