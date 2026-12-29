# Experiment 12: Student Management System Using MERN, Docker and Render *(Value Added)*

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Build a full-stack Student Management System using React (Vite), Express.js, and MongoDB, containerize both backend and frontend with Docker, and prepare Render deployment configuration.

## Project Structure
```text
Experiment-12-MERN-Student-System/
├── backend/
│   ├── models/Student.js
│   ├── routes/students.js
│   ├── .env.example
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── services/studentService.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── index.html
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml
├── render.yaml
└── README.md
```

## API Endpoints
| Method | Path | Description | Success Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) | `200 OK` |
| `GET` | `/api/students` | Retrieve all students | `200 OK` |
| `POST` | `/api/students` | Add a new student | `201 Created` |
| `PUT` | `/api/students/:id` | Update a student | `200 OK` |
| `DELETE` | `/api/students/:id` | Delete a student | `200 OK` |

## Local Setup & Verification
### Backend
```bash
cd Experiment-12-MERN-Student-System/backend
cp .env.example .env
npm install
npm run dev
```

### Frontend
```bash
cd Experiment-12-MERN-Student-System/frontend
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:5173`. Add, edit, and delete student records and refresh to confirm persistence in MongoDB.

## Docker Compose (Optional on Docker-enabled host)
```bash
cd Experiment-12-MERN-Student-System
docker compose up --build -d
```

## Deploying on Render
1. Push this repository to GitHub (already done).
2. In Render, create a new **Blueprint** pointing to `render.yaml` (or create two services manually):
   - **Backend Web Service**: root dir `Experiment-12-MERN-Student-System/backend`, set `MONGODB_URI` (MongoDB Atlas connection string), `PORT=5000`, and `CLIENT_ORIGIN` to the deployed frontend URL.
   - **Frontend Static Site**: root dir `Experiment-12-MERN-Student-System/frontend`, build command `npm install && npm run build`, publish dir `dist`, and set `VITE_API_BASE_URL` to the deployed backend URL.
3. Redeploy the frontend after setting `VITE_API_BASE_URL` (Vite embeds env vars at build time; never store secrets in `VITE_*`).

## Output
Screenshots saved in `../output/`:
- [`../output/Experiment-12.png`](../output/Experiment-12.png) — React Student Management System UI connected to Express + MongoDB.
- [`../output/Experiment-12-API.png`](../output/Experiment-12-API.png) — Live REST API verification (`GET /health`, `POST`, `GET`, `PUT`, `DELETE`).

## Result & Environment Note
The complete MERN application (React + Vite frontend, Express + Mongoose backend, CORS, validation, Dockerfiles, Compose config, and `render.yaml`) was built and verified end-to-end against local MongoDB 9.0. Live Docker builds and Render cloud deployment require Docker Desktop and a Render + MongoDB Atlas account, which are configured via the included `Dockerfile`, `docker-compose.yml`, and `render.yaml`.
