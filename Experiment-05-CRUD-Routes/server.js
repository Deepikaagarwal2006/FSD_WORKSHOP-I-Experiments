const http = require("http");

const PORT = process.env.PORT || 3000;

let students = [
  { id: 1, name: "Aarav", age: 20 },
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload, null, 2));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      if (!body.trim()) {
        return reject(new Error("Request body is empty"));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;
  const cleanUrl = (url || "").split("?")[0];

  try {
    // GET /students
    if (method === "GET" && cleanUrl === "/students") {
      return sendJson(res, 200, students);
    }

    // POST /students
    if (method === "POST" && cleanUrl === "/students") {
      let data;
      try {
        data = await readJsonBody(req);
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }

      if (!data.name || typeof data.name !== "string" || typeof data.age !== "number") {
        return sendJson(res, 400, {
          error: "Please provide valid 'name' (string) and 'age' (number).",
        });
      }

      const newStudent = {
        id: Date.now(),
        name: data.name.trim(),
        age: data.age,
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    }

    // Match /students/:id
    const match = cleanUrl.match(/^\/students\/(\d+)$/);
    if (match) {
      const id = Number(match[1]);
      const index = students.findIndex((s) => s.id === id);

      // PUT /students/:id
      if (method === "PUT") {
        let data;
        try {
          data = await readJsonBody(req);
        } catch (err) {
          return sendJson(res, 400, { error: err.message });
        }

        if (index === -1) {
          return sendJson(res, 404, { error: "Student not found" });
        }

        if (data.name !== undefined && typeof data.name !== "string") {
          return sendJson(res, 400, { error: "'name' must be a string" });
        }
        if (data.age !== undefined && typeof data.age !== "number") {
          return sendJson(res, 400, { error: "'age' must be a number" });
        }

        students[index] = {
          ...students[index],
          name: data.name !== undefined ? data.name.trim() : students[index].name,
          age: data.age !== undefined ? data.age : students[index].age,
        };
        return sendJson(res, 200, students[index]);
      }

      // DELETE /students/:id
      if (method === "DELETE") {
        if (index === -1) {
          return sendJson(res, 404, { error: "Student not found" });
        }
        students.splice(index, 1);
        return sendJson(res, 200, { message: "Student deleted" });
      }
    }

    return sendJson(res, 404, { error: "Route not found" });
  } catch (err) {
    console.error("Server error:", err);
    return sendJson(res, 500, { error: "Internal server error" });
  }
});

server.listen(PORT, () => {
  console.log(`CRUD HTTP server running at http://localhost:${PORT}`);
});
