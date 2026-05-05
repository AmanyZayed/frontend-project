import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStudents, updateStudent } from "../services/api";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");

  useEffect(() => {
    loadStudent();
  }, []);

  const loadStudent = async () => {
    const res = await getStudents();
    const student = res.data.find((s) => s.id === parseInt(id));
    if (student) setName(student.name);
  };

  const handleUpdate = async () => {
    if (!name) {
      alert("Enter name");
      return;
    }

    await updateStudent(id, { name });
    navigate("/students");
  };

  return (
    <div>
      <h1>Edit Student</h1>

      <input
        style={input}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button style={btn} onClick={handleUpdate}>
        Update
      </button>
    </div>
  );
}

const input = {
  padding: "10px",
  marginRight: "10px",
  borderRadius: "5px",
};

const btn = {
  padding: "10px",
  background: "#f4c75e",
  color: "white",
  border: "none",
  borderRadius: "5px",
};

export default EditStudent;