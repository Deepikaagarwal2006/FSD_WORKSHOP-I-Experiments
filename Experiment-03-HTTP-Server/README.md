# Experiment 3: Creating a Basic HTTP Server Using Node.js

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Create a basic HTTP server using Node.js `http.createServer()`, respond with `"Hello World"`, and return appropriate response headers and status code.

## Files
- `package.json` — Project metadata and start script.
- `server.js` — Built-in `http` server responding on port `3000` with status `200 OK`, `Content-Type: text/plain; charset=utf-8`, and custom header `X-Workshop: FSD-Workshop-I`.

## Steps to Run
```bash
cd Experiment-03-HTTP-Server
node server.js
```
Open `http://localhost:3000` in a browser or test with `curl -i http://localhost:3000` / Postman. Stop the server with `Ctrl+C`.

## Output
Screenshot saved at [`../output/Experiment-03.png`](../output/Experiment-03.png).

## Result
The HTTP server started on `http://localhost:3000` and returned status code `200 OK`, body `Hello World`, `Content-Type: text/plain; charset=utf-8`, and custom header `X-Workshop: FSD-Workshop-I`.
