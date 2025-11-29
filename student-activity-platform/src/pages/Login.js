import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setCurrentUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find(
      (u) => u.email === email && u.password === password && u.role === role
    );
    if (existingUser) {
      localStorage.setItem("currentUser", JSON.stringify(existingUser));
      setCurrentUser(existingUser);
      navigate(role === "admin" ? "/admin" : "/student");
    } else {
      alert("User not found. Please sign up first.");
    }
  };

  const handleSignup = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((u) => u.email === email)) {
      alert("User already exists!");
      return;
    }
    const newUser = { email, password, role, activities: [] };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    setCurrentUser(newUser);
    navigate(role === "admin" ? "/admin" : "/student");
  };

  return (
    <div className="page gradient2">
      <div className="content-card">
        <h2>Login / Signup</h2>
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <select onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <br />
        <button className="btn" onClick={handleLogin}>Login</button>
        <button className="btn" onClick={handleSignup}>Sign Up</button>
      </div>
    </div>
  );
}

export default Login;
