import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import Login from "./pages/Login";

function App() {
  const location = useLocation();

  const isLoginPage = location.pathname === "/";

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      
      {!isLoginPage && (
        <nav
          style={{
            marginBottom: "20px",
            padding: "10px",
            background: "#f7f79a",
            borderRadius: "10px",
          }}
        >
          <Link style={linkStyle} to="/home">Home</Link>
          <Link style={linkStyle} to="/students">Students</Link>
          <Link style={linkStyle} to="/students/new">Add</Link>
        </nav>
      )}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/new" element={<AddStudent />} />
        <Route path="/students/:id" element={<EditStudent />} />
      </Routes>
    </div>
  );
}

const linkStyle = {
  color: "black",
  marginRight: "15px",
  textDecoration: "none",
  fontWeight: "bold",
};

export default App;