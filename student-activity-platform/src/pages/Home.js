import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page gradient1">
      <div className="content-card">
        <h1>Welcome to <span>ActivityHub</span> 🎯</h1>
        <p>Organize, track, and enjoy extracurricular activities effortlessly!</p>
        <Link to="/login" className="btn">Get Started</Link>
      </div>
    </div>
  );
}

export default Home;
