import React, { useState } from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import Login from "./Login";
import TouristDashboard from "./TouristDashboard";
import AdminDashboard from "./AdminDashboard";
import "./index.css";
import { mockDB } from "./mockDB";

export default function App() {
  const [section, setSection] = useState("home");
  const [currentUser, setCurrentUser] = useState(null);

  const showSection = (name) => {
    setSection(name);
    if (name === "home") setCurrentUser(null);
  };

  const enterDashboard = (user) => {
    setCurrentUser(user);
    if (user.role === "tourist") setSection("dashboard-tourist");
    else setSection("dashboard-admin");
  };

  return (
    <div>
      <Navbar currentUser={currentUser} showSection={showSection} />

      {section === "home" && <Home showSection={showSection} />}
      {section === "login" && (
        <Login showSection={showSection} enterDashboard={enterDashboard} />
      )}
      {section === "dashboard-tourist" && (
        <TouristDashboard currentUser={currentUser} />
      )}
      {section === "dashboard-admin" && <AdminDashboard />}
    </div>
  );
}