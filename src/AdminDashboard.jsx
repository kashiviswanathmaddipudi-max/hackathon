import React from "react";
import { mockDB } from "./mockDB";

export default function AdminDashboard() {
  return (
    <div className="container section active">
      <h2>Admin Dashboard</h2>

      <div className="grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
        <div className="card" style={{ padding: 20, textAlign: "center" }}>
          <h3 style={{ fontSize: "2rem", color: "var(--primary)" }}>
            {mockDB.users.length}
          </h3>
          <p>Users</p>
        </div>

        <div className="card" style={{ padding: 20, textAlign: "center" }}>
          <h3 style={{ fontSize: "2rem", color: "var(--secondary)" }}>
            {mockDB.bookings.length}
          </h3>
          <p>Bookings</p>
        </div>
      </div>

      <h3>User Registry</h3>

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {mockDB.users.map((u, i) => (
            <tr key={i}>
              <td>{u.name}</td>
              <td>{u.role}</td>
              <td>Active</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}