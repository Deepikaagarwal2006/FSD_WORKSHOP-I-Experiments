# Experiment 6: Express Server Serving Separate HTML Pages

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` by reading them asynchronously using the Node.js `fs/promises` module, with a `404` handler for unknown routes.

## Files
- `package.json` — ES module configuration and `express` dependency.
- `server.js` — Express server with `sendHtmlPage()` helper using `readFile()`, `path`, and `fileURLToPath()`.
- `public/index.html` — Home page served on `/`.
- `public/about.html` — About page served on `/about`.
- `public/contact.html` — Contact page served on `/contact`.

## Steps to Run
```bash
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```
Visit `http://localhost:3000/`, `http://localhost:3000/about`, `http://localhost:3000/contact`, and an unknown route such as `http://localhost:3000/services`.

## Output
Screenshots saved in `../output/`:
- [`../output/Experiment-06-Home.png`](../output/Experiment-06-Home.png)
- [`../output/Experiment-06-About.png`](../output/Experiment-06-About.png)
- [`../output/Experiment-06-Contact.png`](../output/Experiment-06-Contact.png)
- [`../output/Experiment-06-404.png`](../output/Experiment-06-404.png)

## Result
Each defined route asynchronously read and returned its corresponding HTML file with status `200 OK`, and unknown routes returned `404 Not Found` with a "Page not found" page.
