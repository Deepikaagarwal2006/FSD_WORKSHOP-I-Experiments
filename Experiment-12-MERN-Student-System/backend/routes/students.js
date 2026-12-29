import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch {
    res.status(500).json({ error: "Failed to retrieve students" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { rollNo, name, age, branch } = req.body;
    const student = await Student.create({
      rollNo,
      name,
      age: Number(age),
      branch,
    });
    res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "A student with that roll number already exists." });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: "Failed to add student" });
  }
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }
  try {
    const payload = { ...req.body };
    if (payload.age !== undefined) payload.age = Number(payload.age);
    const updated = await Student.findByIdAndUpdate(id, payload, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json(updated);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Roll number already exists." });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: "Failed to update student" });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }
  try {
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json({ message: "Student deleted" });
  } catch {
    res.status(500).json({ error: "Failed to delete student" });
  }
});

export default router;
