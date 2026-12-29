# Experiment 10: Version Control and GitHub Submission

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Push the Express and MongoDB REST API project (and all workshop experiments) to GitHub with a proper `README.md`, `.gitignore`, `.env.example`, and clean folder structure without exposing secrets or `node_modules/`.

## Repository Details
- **Remote URL:** `https://github.com/Deepikaagarwal2006/FSD_WORKSHOP-I-Experiments.git`
- **Branch:** `main`
- **REST API Project:** [`../Experiment-09-REST-API`](../Experiment-09-REST-API)

## Clean Folder Structure (Student REST API)
```text
Experiment-09-REST-API/
├── models/
│   └── Student.js
├── routes/
│   └── students.js
├── .env.example
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

Root repository protections:
- `.gitignore` excludes `node_modules/`, `.env`, `.env.local`, `*.log`, `dist/`, `build/`, and local database files.
- `.env.example` documents variable names only (`PORT`, `MONGODB_URI`) without real credentials.

## Git Commands Used
```bash
git init -b main
git remote add origin https://github.com/Deepikaagarwal2006/FSD_WORKSHOP-I-Experiments.git
git add .
git commit -m "Experiment 09: REST API using Express and MongoDB"
git push -u origin main
```

Each experiment (1 through 12) is committed and pushed sequentially so the commit history clearly reflects step-by-step progress.

## Security Verification
Verify that neither `.env` nor `node_modules/` is tracked:
```bash
git ls-files | findstr /I "node_modules .env"
```
Only `.env.example` template files appear; no real `.env` secrets or `node_modules/` folders are uploaded to GitHub.

## Output
Screenshot saved at [`../output/Experiment-10.png`](../output/Experiment-10.png).

## Result
The repository was initialized, linked to the GitHub remote, committed sequentially experiment by experiment, and pushed cleanly with `.gitignore`, `.env.example`, and documentation in place.
