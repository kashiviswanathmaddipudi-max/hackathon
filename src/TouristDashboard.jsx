import React, { useState } from "react";
import { mockDB } from "./mockDB";

export default function TouristDashboard({ currentUser }) {
  const [tab, setTab] = useState("explore");

  const bookProperty = (name) => {
    mockDB.bookings.push({
      prop: name,
      date: new Date().toLocaleDateString(),
    });

    alert("Booked " + name);
  };

  return (
    <div className="container section active">
      <div className="dash-tabs">
        <div
          className={`dash-tab ${tab === "explore" ? "active" : ""}`}
          onClick={() => setTab("explore")}
        >
          Explore
        </div>

        <div
          className={`dash-tab ${tab === "bookings" ? "active" : ""}`}
          onClick={() => setTab("bookings")}
        >
          My Bookings
        </div>
      </div>

      {tab === "explore" && (
        <div>
          <h2>Hello, {currentUser?.name}</h2>

          <div className="grid">
            <div className="card">
              <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600" />
              <div className="card-content">
                <h4>Sunset Bungalow</h4>
                <p>0.5km from Sunset Point</p>
                <button
                  className="btn-primary"
                  style={{ width: "100%" }}
                  onClick={() => bookProperty("Sunset Bungalow")}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "bookings" && (
        <div>
          <h3>My Bookings</h3>

          {mockDB.bookings.length ? (
            mockDB.bookings.map((b, i) => (
              <div
                key={i}
                className="card"
                style={{ padding: 15, marginBottom: 10 }}
              >
                {b.prop} ({b.date})
              </div>
            ))
          ) : (
            <p>No bookings yet.</p>
          )}
        </div>
      )}
    </div>
  );
}