import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import {
  checkHealth,
  createStudent,
  deleteStudent,
  fetchStudents,
  updateStudent,
} from "./services/studentService.js";

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [apiOnline, setApiOnline] = useState(null);

  async function loadStudents() {
    setLoading(true);
    try {
      const data = await fetchStudents();
      setStudents(data);
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkHealth()
      .then(() => setApiOnline(true))
      .catch(() => setApiOnline(false));
    loadStudents();
  }, []);

  async function handleSave(payload) {
    setBusy(true);
    setFeedback(null);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, payload);
        setFeedback({ type: "success", text: "Student updated" });
        setEditingStudent(null);
      } else {
        await createStudent(payload);
        setFeedback({ type: "success", text: "Student added" });
      }
      await loadStudents();
      return true;
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id) {
    setFeedback(null);
    try {
      await deleteStudent(id);
      if (editingStudent?._id === id) setEditingStudent(null);
      setFeedback({ type: "success", text: "Student deleted" });
      await loadStudents();
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    }
  }

  return (
    <div className="container">
      <header className="hero">
        <div>
          <p className="eyebrow">FSD Workshop-I · Experiment 12 (MERN + Docker + Render)</p>
          <h1>Student Management System</h1>
          <p className="subtitle">ABES Engineering College · B.Tech ECE — Deepika Agarwal (2500320310044)</p>
        </div>
        <span className={`status-badge ${apiOnline === true ? "online" : apiOnline === false ? "offline" : ""}`}>
          {apiOnline === true ? "API Online" : apiOnline === false ? "API Offline" : "Checking..."}
        </span>
      </header>

      {feedback && (
        <div className={`alert ${feedback.type === "error" ? "alert-error" : "alert-success"}`}>
          {feedback.text}
        </div>
      )}

      <StudentForm
        onSubmit={handleSave}
        editingStudent={editingStudent}
        onCancelEdit={() => setEditingStudent(null)}
        busy={busy}
      />

      <StudentList
        students={students}
        onEdit={setEditingStudent}
        onDelete={handleDelete}
        loading={loading}
      />
    </div>
  );
}
