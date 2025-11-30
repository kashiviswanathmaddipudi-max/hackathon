import React from "react";

export default function Navbar({ currentUser, showSection }) {
  return (
    <nav>
      <div className="logo">Stay & Explore</div>

      <div className="nav-links">
        <button className="nav-item" onClick={() => showSection("home")}>
          Home
        </button>

        {!currentUser ? (
          <button className="btn-primary" onClick={() => showSection("login")}>
            Login
          </button>
        ) : (
          <>
            <span>Hi, {currentUser.name}</span>
            <button
              className="nav-item"
              style={{ color: "var(--primary)" }}
              onClick={() => showSection("home")}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}