import { useState } from "react";
import { createStudent } from "../services/api";
import { useNavigate } from "react-router-dom";

function AddStudent() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleAdd = async () => {
    if (!name) {
      alert("Enter name");
      return;
    }

    await createStudent({ name });
    navigate("/students");
  };

  return (
    <div>
      <h1>Add Student</h1>

      <input
        style={input}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />

      <button style={btn} onClick={handleAdd}>
        Add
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
  background: "#5ef4cc",
  color: "white",
  border: "none",
  borderRadius: "5px",
};

export default AddStudent;