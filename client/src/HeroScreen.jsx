import React from "react";
import { useNavigate } from "react-router-dom";

export default function HeroScreen() {
  const navigate = useNavigate();

  function handleContinue() {
    localStorage.setItem("hasViewedHero", "true");
    navigate("/dashboard");
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #C2E9FF, #DFFFCB)",
        textAlign: "center",
        padding: 20,
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: 800,
          marginBottom: 20,
        }}
      >
        Welcome to EcoKnowledge
      </h1>

      <p
        style={{
          fontSize: "1.2rem",
          maxWidth: 600,
          marginBottom: 30,
        }}
      >
        “In our every deliberation, we must consider the impact of our decisions
        on the next seven generations.”
      </p>

      <button
        onClick={handleContinue}
        style={{
          padding: "14px 32px",
          background: "#007BFF",
          color: "white",
          fontWeight: 700,
          fontSize: "1rem",
          border: "2px solid black",
          borderRadius: "12px",
          cursor: "pointer",
        }}
      >
        Continue →
      </button>
    </div>
  );
}
