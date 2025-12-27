import React from "react";

function App() {
  return (
    <div>
      {/* System Title / Header */}
      <h2>Management System</h2>

      {/* Navigation Menu */}
      <nav>
        <span>Items</span>
        <span>Records</span>
      </nav>

      {/* Dashboard */}
      <h1>Dashboard</h1>

      {/* Dashboard Metrics */}
      <div>
        <p>Total Items</p>
        <p>Active</p>
        <p>Pending</p>
      </div>
    </div>
  );
}

export default App;
