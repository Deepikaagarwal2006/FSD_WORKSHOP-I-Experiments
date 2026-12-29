# Experiment 8: MongoDB CRUD Operations Using `mongosh`

**Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim
Perform insert, find (with comparison operator `$gt`), update (with `$set`), and delete operations on `studentDB.students` using `mongosh`.

## Files
- `crud.js` — `mongosh` script that inserts five student records, queries students older than 20, updates a student's age using `$set`, deletes one student, and prints the remaining collection.

## Steps to Run
Ensure MongoDB (`mongod`) is running locally on `127.0.0.1:27017`:
```bash
cd Experiment-08-Mongosh-CRUD
mongosh --file crud.js
```

## Output
Screenshot saved at [`../output/Experiment-08.png`](../output/Experiment-08.png).

## Result
- `insertMany()` inserted 5 student records.
- `find({ age: { $gt: 20 } })` returned the 3 students older than 20 (`Diya`, `Kabir`, `Rohan`).
- `updateOne()` with `$set` updated `ECE102` (`Diya`) from age `21` to `22` (`matchedCount: 1, modifiedCount: 1`).
- `deleteOne()` removed `ECE104` (`Meera`) (`deletedCount: 1`), leaving 4 student documents.
