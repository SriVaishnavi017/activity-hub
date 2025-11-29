import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ currentUser, setCurrentUser }) => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">ActivityHub</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        {!currentUser && <Link to="/login">Login</Link>}
        {currentUser && currentUser.role === "admin" && <Link to="/admin">Admin</Link>}
        {currentUser && currentUser.role === "student" && <Link to="/student">Student</Link>}
        {currentUser && <button onClick={logout} className="logout-btn">Logout</button>}
      </div>
    </nav>
  );
};

export default Navbar;
