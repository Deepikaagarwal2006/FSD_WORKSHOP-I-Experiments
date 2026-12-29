const fs = require("fs/promises");
const path = require("path");

const fileName = "notes.txt";
const dirName = "demo-dir";
const renamedDirName = "demo-dir-renamed";

async function runFileAndDirCrud() {
  try {
    // ===== FILE CRUD =====
    console.log("--- File CRUD Operations ---");

    // Create
    await fs.writeFile(fileName, "FSD Workshop-I", "utf8");
    console.log("File created.");

    // Read
    const originalContent = await fs.readFile(fileName, "utf8");
    console.log("Original content:");
    console.log(originalContent);

    // Update (append)
    await fs.appendFile(fileName, "\nLearning Node.js file system module.", "utf8");

    // Read updated content
    const updatedContent = await fs.readFile(fileName, "utf8");
    console.log("\nUpdated content:");
    console.log(updatedContent);

    // Delete
    await fs.unlink(fileName);
    console.log("\nFile deleted.");

    // Verify deletion
    try {
      await fs.access(fileName);
      console.log(`Verification: ${fileName} still exists.`);
    } catch {
      console.log(`Verification: ${fileName} is no longer present after the program completes.`);
    }

    // ===== DIRECTORY CRUD =====
    console.log("\n--- Directory CRUD Operations ---");

    // Create directory
    await fs.mkdir(dirName, { recursive: true });
    console.log(`Directory created: ${dirName}`);

    // Create a sample file inside directory and list contents
    const nestedFile = path.join(dirName, "info.txt");
    await fs.writeFile(nestedFile, "Inside demo directory", "utf8");
    const entries = await fs.readdir(dirName);
    console.log(`Directory contents of ${dirName}:`, entries);

    // Rename (update) directory
    await fs.rename(dirName, renamedDirName);
    console.log(`Directory renamed: ${dirName} -> ${renamedDirName}`);

    // Delete directory recursively
    await fs.rm(renamedDirName, { recursive: true, force: true });
    console.log(`Directory deleted: ${renamedDirName}`);
  } catch (error) {
    console.error("File system operation error:", error.message);
  }
}

runFileAndDirCrud();
