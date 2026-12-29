# Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests in Node.js using the built-in `http` module with JSON body parsing and in-memory CRUD storage.

## Files
- `package.json` — Project metadata and start script.
- `server.js` — Native Node.js HTTP server implementing student CRUD routes.

## Endpoints
| Method | Path | Description | Success Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/students` | List all students | `200 OK` |
| `POST` | `/students` | Create a new student | `201 Created` |
| `PUT` | `/students/:id` | Update a student by ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200 OK` |

Invalid JSON or missing/invalid fields return `400 Bad Request`. Unknown routes or non-existent IDs return `404 Not Found`.

## Steps to Run
```bash
cd Experiment-05-CRUD-Routes
node server.js
```
Test all four routes using Postman or `curl`.

## Output
Screenshot saved at [`../output/Experiment-05.png`](../output/Experiment-05.png).

## Result
All four HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) were verified with proper status codes and JSON payloads. Because storage is in-memory, records reset when the server restarts.
