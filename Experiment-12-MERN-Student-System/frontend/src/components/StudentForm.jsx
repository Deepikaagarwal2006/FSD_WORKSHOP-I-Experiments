import { useEffect, useState } from "react";

const INITIAL = { rollNo: "", name: "", age: "", branch: "" };

export default function StudentForm({ onSubmit, editingStudent, onCancelEdit, busy }) {
  const [form, setForm] = useState(INITIAL);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        rollNo: editingStudent.rollNo || "",
        name: editingStudent.name || "",
        age: String(editingStudent.age ?? ""),
        branch: editingStudent.branch || "",
      });
    } else {
      setForm(INITIAL);
    }
  }, [editingStudent]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await onSubmit({
      rollNo: form.rollNo.trim(),
      name: form.name.trim(),
      age: Number(form.age),
      branch: form.branch.trim(),
    });
    if (ok && !editingStudent) {
      setForm(INITIAL);
    }
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h2>{editingStudent ? "Update Student" : "Add Student"}</h2>
      <div className="form-grid">
        <label>
          Roll No
          <input
            name="rollNo"
            value={form.rollNo}
            onChange={handleChange}
            placeholder="e.g. ECE301"
            required
          />
        </label>
        <label>
          Full Name
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Aditi"
            required
          />
        </label>
        <label>
          Age
          <input
            name="age"
            type="number"
            min="15"
            max="100"
            value={form.age}
            onChange={handleChange}
            placeholder="20"
            required
          />
        </label>
        <label>
          Branch
          <input
            name="branch"
            value={form.branch}
            onChange={handleChange}
            placeholder="e.g. ECE"
            required
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Saving..." : editingStudent ? "Update Student" : "Add Student"}
        </button>
        {editingStudent && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
