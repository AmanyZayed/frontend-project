import { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/api";
import { Link } from "react-router-dom";

function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    fetchStudents();
  };

  return (
    <div>
      <h1>Students</h1>

      {students.map((s) => (
        <div style={card} key={s.id}>
          <span style={{ color: "black" }}>{s.name}</span>

          <div>
            <button style={btnDelete} onClick={() => handleDelete(s.id)}>
              Delete
            </button>

            <Link to={`/students/${s.id}`}>
              <button style={btnEdit}>Edit</button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

const card = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px",
  marginBottom: "10px",
  background: "#5ef4cc",
  borderRadius: "10px",
  color: "white",
};

const btnDelete = {
  marginRight: "10px",
  background: "#a15ef4",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "5px",
};

const btnEdit = {
  background: "#f45ecc",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "5px",
};

export default Students;