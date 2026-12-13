
import React from "react";

function Attendance() {
  return (
    <div className="page-container">
      <h1>Attendance</h1>
      <p>Track your daily attendance here.</p>

      <div className="attendance-cards">
        <div className="attendance-card">
          <h3>Total Classes</h3>
          <h2>40</h2>
        </div>

        <div className="attendance-card">
          <h3>Present</h3>
          <h2>32</h2>
        </div>

        <div className="attendance-card">
          <h3>Absent</h3>
          <h2>8</h2>
        </div>

        <div className="attendance-card">
          <h3>Attendance</h3>
          <h2>80%</h2>
        </div>
      </div>
    </div>
  );
}

export default Attendance;
