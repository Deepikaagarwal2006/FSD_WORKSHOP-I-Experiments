// Experiment 7: MongoDB Database and Collection Setup (mongosh script)
// Run with: mongosh --file setup.js

db = db.getSiblingDB("studentDB");
print("Switched to db:", db.getName());

// Create students collection (ignore if it already exists)
try {
  printjson(db.createCollection("students"));
} catch (err) {
  print("Collection status:", err.message);
}

// Insert one sample student document so studentDB is persisted
const insertResult = db.students.insertOne({
  rollNo: "ECE001",
  name: "Deepika Agarwal",
  age: 20,
  branch: "ECE",
});
print("insertOne result:");
printjson(insertResult);

// Verify databases, collections, and documents
print("\nDatabases:");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

print("\nCollections in studentDB:");
printjson(db.getCollectionNames());

print("\nDocuments in studentDB.students:");
printjson(db.students.find().toArray());
