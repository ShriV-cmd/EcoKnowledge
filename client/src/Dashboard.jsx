import React, { useState, useEffect } from "react";
import { auth, googleSignOut } from "./firebase";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const [ecoScore, setEcoScore] = useState(0);
  const [lifetime, setLifetime] = useState(0);
  const [popupMessage, setPopupMessage] = useState(null);
  const [localTime, setLocalTime] = useState("");
  const [activeCity, setActiveCity] = useState("San Francisco");
  const [hasViewedHero, setHasViewedHero] = useState(false);
  const [lastAction, setLastAction] = useState(Date.now());
  const [activityLog, setActivityLog] = useState([]);

  const cityScores = {
    "San Francisco": 72,
    "New York": 65,
    "Los Angeles": 58,
    "Mountain House": 80,
    "Austin": 70
  };

  useEffect(() => {
    const viewed = localStorage.getItem("hasViewedHero") === "true";
    setHasViewedHero(viewed);

    if (!user) navigate("/signin");
    else if (!viewed) navigate("/hero");
  }, [user, navigate]);

  useEffect(() => {
    const timer = setInterval(() => setLocalTime(new Date().toLocaleString()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const inactiveMs = Date.now() - lastAction;
      if (inactiveMs >= 86400000) {
        setEcoScore(prev => Math.max(prev - 1, 0));
        setLastAction(Date.now());
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [lastAction]);

  function showPopup(msg) {
    setPopupMessage(msg);
    setTimeout(() => setPopupMessage(null), 2500);
  }

  function handleCityChange(e) {
    setActiveCity(e.target.value);
  }

  function handleLogout() {
    googleSignOut();
    localStorage.removeItem("hasViewedHero");
    setEcoScore(0);
    setLifetime(0);
    navigate("/");
  }

  if (!user) return null;

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #C2E9FF, #DFFFCB)",
      }}
    >
      {/* Header */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>EcoKnowledge</h1>
        <div style={{ display: "flex", gap: 12 }}>
          <select
            value={activeCity}
            onChange={handleCityChange}
            style={{
              padding: "6px",
              borderRadius: 8,
              border: "2px solid black",
            }}
          >
            {Object.keys(cityScores).map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <button
            onClick={handleLogout}
            style={{
              padding: "8px 16px",
              background: "#FF4B4B",
              color: "white",
              border: "2px solid black",
              borderRadius: 10,
              fontWeight: 600,
            }}
          >
            Log Out
          </button>
        </div>
      </header>

      {/* Stats */}
      <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
        <div
          style={{
            flex: 1,
            background: "white",
            padding: "20px",
            borderRadius: 12,
            border: "2px solid black",
          }}
        >
          <h2>EcoScore: {ecoScore}/100</h2>
          <p style={{ fontSize: "0.85rem" }}>
            (-1 per inactive day · + donations/volunteering · adjusts w/ carbon)
          </p>
        </div>
        <div
          style={{
            flex: 1,
            background: "white",
            padding: "20px",
            borderRadius: 12,
            border: "2px solid black",
          }}
        >
          <h2>Lifetime Impact: {lifetime}</h2>
          <p style={{ fontSize: "0.85rem" }}>
            Total contribution, never decreases
          </p>
        </div>
        <div
          style={{
            flex: 1,
            background: "white",
            padding: "20px",
            borderRadius: 12,
            border: "2px solid black",
          }}
        >
          <h2>City Score: {cityScores[activeCity]}/100</h2>
          <p style={{ fontSize: "0.85rem" }}>Static estimated average</p>
          <p style={{ fontSize: "0.8rem", marginTop: 10 }}>Time: {localTime}</p>
        </div>
      </div>

      {/* Donate */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: 12,
          border: "2px solid black",
          marginBottom: 20,
        }}
      >
        <h3>Donate</h3>
        <button
          onClick={() => {
            setEcoScore((e) => Math.min(e + 2, 100));
            setLifetime((l) => l + 2);
            showPopup(" Donation Logged");
          }}
          style={{
            padding: "10px 20px",
            borderRadius: 8,
            border: "2px solid black",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          + Log Donation
        </button>
      </div>

      {/* Volunteer */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: 12,
          border: "2px solid black",
          marginBottom: 20,
        }}
      >
        <h3>Volunteer</h3>
        <button
          onClick={() => {
            setEcoScore((e) => Math.min(e + 3, 100));
            setLifetime((l) => l + 3);
            showPopup(" Volunteer Hours Logged");
          }}
          style={{
            padding: "10px 20px",
            borderRadius: 8,
            border: "2px solid black",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          + Log Volunteer Hours
        </button>
      </div>

      {/* Carbon Estimate */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: 12,
          border: "2px solid black",
        }}
      >
        <h3>Carbon Quick Estimate</h3>
        <p>Simulate emission — HIGH IMPACT lowers score.</p>
        <button
          onClick={() => {
            setEcoScore((e) => Math.max(e - 5, 0));
            showPopup(" High Carbon — EcoScore -5");
          }}
          style={{
            padding: "10px 20px",
            borderRadius: 8,
            border: "2px solid black",
            fontWeight: 600,
            cursor: "pointer",
            background: "#FFCC00",
          }}
        >
          Bad Estimate
        </button>
        <button
          onClick={() => {
            setEcoScore((e) => Math.min(e + 2, 100));
            showPopup(" Clean Estimate — EcoScore +2");
          }}
          style={{
            marginLeft: 10,
            padding: "10px 20px",
            borderRadius: 8,
            border: "2px solid black",
            fontWeight: 600,
            cursor: "pointer",
            background: "#8AFF9D",
          }}
        >
          Good Estimate
        </button>
      </div>

      {/* Popup */}
      {popupMessage && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%) scale(1)",
            background: "white",
            padding: "18px 30px",
            borderRadius: 12,
            border: "2px solid black",
            boxShadow: "0 5px 18px rgba(0,0,0,0.2)",
            fontSize: "1rem",
            fontWeight: 600,
            zIndex: 9999,
          }}
        >
          {popupMessage}
        </div>
      )}
    </div>
  );
}
