# Experiment 9: Developing a REST API Using Express and MongoDB

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Build a RESTful CRUD API for managing students using Express.js, Mongoose, and MongoDB with environment variables (`dotenv`), validation, and proper HTTP status codes.

## Project Structure
```text
Experiment-09-REST-API/
├── models/
│   └── Student.js
├── routes/
│   └── students.js
├── .env.example
├── package.json
├── server.js
└── README.md
```

## Environment Setup
Copy `.env.example` to `.env`:
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
```
Never commit `.env` or real database credentials to GitHub.

## Steps to Run
```bash
cd Experiment-09-REST-API
npm install
node server.js
```

## API Endpoints
| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/` | API health check message | `200 OK` |
| `POST` | `/students` | Create a new student document | `201 Created` |
| `GET` | `/students` | Retrieve all students | `200 OK` |
| `PUT` | `/students/:id` | Update a student by MongoDB `_id` | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by MongoDB `_id` | `200 OK` |

Invalid ObjectIds or schema validation errors return `400 Bad Request`; missing records return `404 Not Found`.

## Output
Screenshot saved at [`../output/Experiment-09.png`](../output/Experiment-09.png).

## Result
The Express + MongoDB REST API connected cleanly to MongoDB, started on port `3000`, and passed end-to-end `POST`, `GET`, `PUT`, and `DELETE` verification with Mongoose schema validation and timestamps.
