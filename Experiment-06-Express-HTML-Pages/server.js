import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");

const app = express();
const PORT = process.env.PORT || 3000;

async function sendHtmlPage(fileName, res) {
  const filePath = path.join(publicDir, fileName);
  try {
    const content = await readFile(filePath, "utf8");
    res.status(200).type("html").send(content);
  } catch (error) {
    console.error(`Failed to read ${fileName}:`, error.message);
    res.status(500).type("text/plain").send("Internal Server Error");
  }
}

app.get("/", (_req, res) => sendHtmlPage("index.html", res));
app.get("/about", (_req, res) => sendHtmlPage("about.html", res));
app.get("/contact", (_req, res) => sendHtmlPage("contact.html", res));

// Unknown routes
app.use((_req, res) => {
  res
    .status(404)
    .type("html")
    .send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>404 - Page Not Found</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; margin: 0; background: #f8fafc; color: #0f172a; }
    nav { background: #1e293b; padding: 14px 28px; display: flex; gap: 20px; }
    nav a { color: #e2e8f0; text-decoration: none; font-weight: 500; }
    main { max-width: 760px; margin: 60px auto; padding: 36px; background: #fff; border-radius: 12px; box-shadow: 0 4px 20px rgba(15,23,42,.06); text-align: center; }
    h1 { color: #dc2626; font-size: 2.2rem; margin-bottom: 8px; }
    p { color: #475569; }
    a.btn { display: inline-block; margin-top: 16px; padding: 10px 20px; background: #2563eb; color: #fff; border-radius: 8px; text-decoration: none; }
  </style>
</head>
<body>
  <nav><a href="/">Home</a><a href="/about">About</a><a href="/contact">Contact</a></nav>
  <main>
    <h1>404 — Page not found</h1>
    <p>The route you requested does not exist on this Express server.</p>
    <a class="btn" href="/">Back to Home</a>
  </main>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
