import React from "react";
import { useNavigate } from "react-router-dom";

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #DFFFE2, #B7F3FF)"
    }}>
      <h1 style={{ fontSize: "2.8rem", fontWeight: 800, marginBottom: 20 }}>
        Welcome to EcoKnowledge
      </h1>
      <p style={{ maxWidth: 480, textAlign: "center", fontSize: "1rem", marginBottom: 30 }}>
        Measure your environmental impact. Take action. Track your progress over time.
      </p>
      
      <div style={{ display: "flex", gap: 16 }}>
        <button
          onClick={() => navigate("/signin")}
          style={{
            padding: "12px 28px",
            fontSize: "1rem",
            fontWeight: 600,
            borderRadius: 12,
            border: "2px solid black",
            background: "white",
            cursor: "pointer"
          }}>
          Sign In
        </button>

        <button
          onClick={() => navigate("/signup")}
          style={{
            padding: "12px 28px",
            fontSize: "1rem",
            fontWeight: 600,
            borderRadius: 12,
            border: "2px solid black",
            background: "#007ACC",
            color: "white",
            cursor: "pointer"
          }}>
          Create Account
        </button>
      </div>
    </div>
  );
}
