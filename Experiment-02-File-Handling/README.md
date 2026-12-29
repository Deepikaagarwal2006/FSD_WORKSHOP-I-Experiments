# Experiment 2: File Handling Using the Node.js `fs` Module

**Course Outcome:** CO2 | **Knowledge Level:** K3

## Aim
Perform create, read, update and delete (CRUD) operations on files and directories using the asynchronous promise-based Node.js `fs/promises` module with `try/catch` error handling.

## Files
- `package.json` — Project metadata and start script.
- `file-crud.js` — Demonstrates file CRUD (`writeFile`, `readFile`, `appendFile`, `unlink`) and directory CRUD (`mkdir`, `readdir`, `rename`, `rm`).

## Steps to Run
```bash
cd Experiment-02-File-Handling
node file-crud.js
```

## Output
Screenshot saved at [`../output/Experiment-02.png`](../output/Experiment-02.png).

## Result
Successfully performed asynchronous file and directory CRUD operations using `fs/promises` with `async/await` and `try/catch` error handling. Both the temporary text file (`notes.txt`) and directory (`demo-dir`) were verified as created, updated, read, and deleted cleanly.
