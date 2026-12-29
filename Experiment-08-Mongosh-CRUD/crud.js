// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run with: mongosh --file crud.js

db = db.getSiblingDB("studentDB");
print("Switched to db:", db.getName());

// Start with a clean students collection for reproducible lab output
db.students.deleteMany({});

// 1. CREATE: Insert five student documents
const insertResult = db.students.insertMany([
  { rollNo: "ECE101", name: "Aarav", age: 19, branch: "ECE" },
  { rollNo: "ECE102", name: "Diya", age: 21, branch: "ECE" },
  { rollNo: "ECE103", name: "Kabir", age: 22, branch: "ECE" },
  { rollNo: "ECE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "ECE105", name: "Rohan", age: 23, branch: "ECE" },
]);
print("\nAfter insertMany(): five documents inserted.");
printjson(insertResult);

// 2. READ: Display all documents
print("\nAll documents in studentDB.students:");
printjson(db.students.find({}, { _id: 0 }).toArray());

// 3. READ with filter: Find students older than 20
print("\nQuery: db.students.find({ age: { $gt: 20 } })");
printjson(db.students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray());

// 4. UPDATE: Update a student's age using $set
print("\nSelected student before update (ECE102):");
printjson(db.students.findOne({ rollNo: "ECE102" }, { _id: 0 }));

const updateResult = db.students.updateOne(
  { rollNo: "ECE102" },
  { $set: { age: 22 } }
);
print("\nAfter updateOne():");
printjson(updateResult);

print("\nUpdated document:");
printjson(db.students.findOne({ rollNo: "ECE102" }, { _id: 0 }));

// 5. DELETE: Delete one student
print("\nSelected student to delete (ECE104):");
printjson(db.students.findOne({ rollNo: "ECE104" }, { _id: 0 }));

const deleteResult = db.students.deleteOne({ rollNo: "ECE104" });
print("\nAfter deleteOne():");
printjson(deleteResult);

// Verify remaining documents
const remaining = db.students.find({}, { _id: 0 }).toArray();
print(`\nFinal collection contains ${remaining.length} student documents:`);
printjson(remaining);
