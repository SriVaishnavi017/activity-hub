import React, { useState, useEffect } from "react";

function AdminDashboard({ currentUser }) {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState("");
  const [studentsData, setStudentsData] = useState([]);

  useEffect(() => {
    const savedEvents = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(savedEvents);

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const studentList = users.filter((u) => u.role === "student");
    setStudentsData(studentList);
  }, []);

  const addEvent = () => {
    if (!newEvent.trim()) return;
    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    localStorage.setItem("events", JSON.stringify(updatedEvents));
    setNewEvent("");
  };

  return (
    <div className="page gradient3">
      <div className="content-card">
        <h2>Admin Dashboard 🧑‍💼</h2>
        <p>Welcome, {currentUser?.email}</p>

        <h3>Create New Global Activity:</h3>
        <input
          type="text"
          placeholder="Enter new event"
          value={newEvent}
          onChange={(e) => setNewEvent(e.target.value)}
        />
        <button onClick={addEvent} className="btn">Add Event</button>

        <h3>Admin Created Activities:</h3>
        <ul>
          {events.length > 0 ? events.map((e, i) => <li key={i}>{e}</li>) : <p>No events yet.</p>}
        </ul>

        <hr />

        <h3>Students & Their Activities:</h3>
        {studentsData.length === 0 ? (
          <p>No students yet.</p>
        ) : (
          <div>
            {studentsData.map((s, i) => (
              <div key={i} style={{ textAlign: "left", marginBottom: "10px" }}>
                <strong>{s.email}</strong>
                <ul>
                  {s.activities && s.activities.length > 0 ? (
                    s.activities.map((a, j) => <li key={j}>{a}</li>)
                  ) : (
                    <p style={{ marginLeft: "15px" }}>No activities added</p>
                  )}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
