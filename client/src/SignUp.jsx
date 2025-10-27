import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function SignUp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSignUp(e) {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Email already in use or invalid format.");
    }
  }

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #FFE8E8, #E2F3FF)"
    }}>
      <h2 style={{ fontSize: "2rem", marginBottom: 20 }}>Create Account</h2>

      <form onSubmit={handleSignUp} style={{ display: "flex", flexDirection: "column", gap: 12, width: 300 }}>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ padding: 10, borderRadius: 8, border: "2px solid black" }}
        />

        <input
          type="password"
          placeholder="Password (min 6 characters)"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ padding: 10, borderRadius: 8, border: "2px solid black" }}
        />

        {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

        <button
          type="submit"
          style={{
            padding: "12px",
            background: "#28A745",
            color: "white",
            fontWeight: 600,
            borderRadius: 8,
            border: "2px solid black",
            cursor: "pointer"
          }}>
          Create Account
        </button>
      </form>

      <p style={{ marginTop: 20, fontSize: 14 }}>
        Already have an account?{" "}
        <span
          onClick={() => navigate("/signin")}
          style={{ color: "#007ACC", cursor: "pointer", textDecoration: "underline" }}>
          Sign In
        </span>
      </p>
    </div>
  );
}
