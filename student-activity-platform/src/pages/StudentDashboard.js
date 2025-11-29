import React, { useEffect, useState } from "react";

function StudentDashboard({ currentUser }) {
  const [events, setEvents] = useState([]);
  const [myActivities, setMyActivities] = useState(currentUser?.activities || []);
  const [customActivity, setCustomActivity] = useState("");

  useEffect(() => {
    const allEvents = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(allEvents);
  }, []);

  const joinActivity = (activity) => {
    if (myActivities.includes(activity)) return;
    const updated = [...myActivities, activity];
    setMyActivities(updated);
    updateUserActivities(updated);
  };

  const addCustomActivity = () => {
    if (!customActivity.trim()) return alert("Please enter an activity name!");
    const newAct = `🧩 ${customActivity}`;
    const updated = [...myActivities, newAct];
    setMyActivities(updated);
    updateUserActivities(updated);
    setCustomActivity("");
  };

  const updateUserActivities = (updated) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.email === currentUser.email ? { ...u, activities: updated } : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify({ ...currentUser, activities: updated }));
  };

  return (
    <div className="page gradient4">
      <div className="content-card">
        <h2>Student Dashboard 🎓</h2>
        <p>Welcome, {currentUser?.email}</p>

        <h3>Available Admin Activities:</h3>
        <ul>
          {events.length === 0 ? (
            <p>No admin activities yet.</p>
          ) : (
            events.map((e, i) => (
              <li key={i}>
                {e}{" "}
                {!myActivities.includes(e) && (
                  <button className="btn" onClick={() => joinActivity(e)}>Join</button>
                )}
              </li>
            ))
          )}
        </ul>

        <hr />

        <h3>Create Your Own Activity:</h3>
        <input
          type="text"
          placeholder="e.g. Coding Club, Art Workshop"
          value={customActivity}
          onChange={(e) => setCustomActivity(e.target.value)}
        />
        <button className="btn" onClick={addCustomActivity}>Add My Activity</button>

        <h3>My Activities:</h3>
        <ul>
          {myActivities.length > 0 ? (
            myActivities.map((a, i) => <li key={i}>{a}</li>)
          ) : (
            <p>No activities yet.</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default StudentDashboard;
