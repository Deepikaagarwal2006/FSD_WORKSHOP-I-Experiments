export default function StudentList({ students, onEdit, onDelete, loading }) {
  return (
    <section className="card">
      <div className="list-header">
        <h2>Students</h2>
        <span className="pill">{students.length} total</span>
      </div>

      {loading ? (
        <p className="muted">Loading student records...</p>
      ) : students.length === 0 ? (
        <p className="muted">No students found. Add one using the form above.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Age</th>
                <th>Branch</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td className="mono">{student.rollNo}</td>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>
                    <span className="branch-tag">{student.branch}</span>
                  </td>
                  <td className="actions">
                    <button
                      type="button"
                      className="btn btn-edit"
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => onDelete(student._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
