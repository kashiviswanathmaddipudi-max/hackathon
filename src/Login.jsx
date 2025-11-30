import React, { useState } from "react";
import { mockDB } from "./mockDB";

export default function Login({ showSection, enterDashboard }) {
  const [roleTab, setRoleTab] = useState("tourist");
  const [signupMode, setSignupMode] = useState(false);

  const loginUser = (role) => {
    const user = {
      name: role === "tourist" ? "Traveler" : "Admin",
      role,
    };
    enterDashboard(user);
  };

  const signupUser = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const role = e.target.role.value;

    mockDB.users.push({ name, role });
    enterDashboard({ name, role });
  };

  return (
    <div className="container section active">
      <div className="login-wrapper">
        <div className="login-card">
          <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            {signupMode ? "Create Account" : "Welcome Back"}
          </h2>

          {!signupMode && (
            <div className="role-switch">
              <button
                className={roleTab === "tourist" ? "active" : ""}
                onClick={() => setRoleTab("tourist")}
              >
                Tourist
              </button>

              <button
                className={roleTab === "admin" ? "active" : ""}
                onClick={() => setRoleTab("admin")}
              >
                Admin
              </button>
            </div>
          )}

          {/* LOGIN FORMS */}
          {!signupMode && roleTab === "tourist" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                loginUser("tourist");
              }}
            >
              <input type="email" placeholder="Tourist Email" required />
              <input type="password" placeholder="Password" required />
              <button className="form-action-btn" style={{ width: "100%" }}>
                Login as Tourist
              </button>

              <p className="switch-link">
                New?{" "}
                <a onClick={() => setSignupMode(true)}>Create Account</a>
              </p>
            </form>
          )}

          {!signupMode && roleTab === "admin" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                loginUser("admin");
              }}
            >
              <input type="email" placeholder="Admin Email" required />
              <input type="password" placeholder="Password" required />

              <button
                className="form-action-btn"
                style={{ width: "100%", background: "var(--secondary)" }}
              >
                Login as Admin
              </button>

              <p className="switch-link">
                New Admin?{" "}
                <a onClick={() => setSignupMode(true)}>Register</a>
              </p>
            </form>
          )}

          {/* SIGNUP FORM */}
          {signupMode && (
            <form onSubmit={signupUser}>
              <select name="role">
                <option value="tourist">I am a Tourist</option>
                <option value="admin">I am an Admin</option>
              </select>

              <input name="name" type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email" required />
              <input type="password" placeholder="Create Password" required />

              <button className="form-action-btn" style={{ width: "100%" }}>
                Create Account
              </button>

              <p className="switch-link">
                <a onClick={() => setSignupMode(false)}>Back to Login</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}