# Experiment 11: Dockerizing a Node.js and MongoDB Application *(Value Added)*

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Write a `Dockerfile` and `.dockerignore` for a Node.js + MongoDB Express REST API, build a Docker image, and run the containerized application using runtime environment variables.

## Files
- `Dockerfile` — Multi-step image build using `node:22-alpine`, `npm ci --omit=dev`, exposed port `3000`, and `npm start`.
- `.dockerignore` — Excludes `node_modules`, `.env`, `.git`, logs, and `README.md` from build context.
- `docker-compose.yml` — Runs the API container alongside MongoDB (`mongo:7`) with persistent volume storage.
- `.env.example` — Template for `PORT` and `MONGODB_URI` (no real secrets stored in Dockerfile or Git).
- `package.json`, `server.js`, `models/Student.js` — Containerized Student REST API.

## Steps to Build & Run (with Docker Desktop)
First generate `package-lock.json` locally if not present (`npm install --package-lock-only`), then run:

### Option 1: Docker CLI
```bash
cd Experiment-11-Docker
docker build -t fsd-student-api .
docker run --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
docker ps
docker logs student-api
```
Stop and remove after testing:
```bash
docker stop student-api
docker rm student-api
```

### Option 2: Docker Compose (API + MongoDB)
```bash
cd Experiment-11-Docker
docker compose up --build -d
docker ps
curl http://localhost:3000/
```
Shut down:
```bash
docker compose down
```

## Security Note
Never place real database URIs, passwords, or `.env` files inside the `Dockerfile` or commit them to Git. Always inject `MONGODB_URI` and `PORT` at runtime using `-e` or Compose environment configuration.

## Output
Screenshot saved at [`../output/Experiment-11.png`](../output/Experiment-11.png).

## Result & Environment Note
The `Dockerfile`, `.dockerignore`, `docker-compose.yml`, `.env.example`, and Node.js + MongoDB API source files were authored and validated locally (including Node.js syntax check and local dependency inspection). **Docker Desktop is not installed on the current machine**, so `docker build` / `docker run` should be executed on a Docker-enabled host to capture live container runtime logs.
