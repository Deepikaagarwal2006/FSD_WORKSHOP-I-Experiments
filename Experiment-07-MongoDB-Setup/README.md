# Experiment 7: MongoDB Database and Collection Setup

**Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim
Install/start MongoDB locally (or use MongoDB Atlas) and create a database named `studentDB` with a collection named `students`, then insert and inspect a sample student document using `mongosh`.

## Files
- `setup.js` — `mongosh` script to switch to `studentDB`, create the `students` collection, insert one sample document, and list databases/collections/documents.

## Steps to Run
Ensure MongoDB (`mongod`) is running locally on `127.0.0.1:27017` (or pass your Atlas connection string):
```bash
cd Experiment-07-MongoDB-Setup
mongosh --file setup.js
```
Or interactively inside `mongosh`:
```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({ rollNo: "ECE001", name: "Deepika Agarwal", age: 20, branch: "ECE" })
show dbs
show collections
db.students.find()
```

## Output
Screenshot saved at [`../output/Experiment-07.png`](../output/Experiment-07.png).

## Result
Successfully connected to local MongoDB 9.0 using `mongosh`, switched to `studentDB`, created the `students` collection, inserted a sample student record, and verified persistence using `listDatabases`, `getCollectionNames()`, and `find()`.
