import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleSignIn } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleEmailSignIn(e) {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/hero");
    } catch (err) {
      setError("Invalid email or password.");
    }
  }

  async function handleGoogleLogin() {
    try {
      await googleSignIn();
      navigate("/hero");
    } catch (err) {
      setError("Google Sign-In failed. Try again.");
    }
  }

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #FFFDE1, #D6F2FF)"
    }}>
      <h2 style={{ fontSize: "2rem", marginBottom: 20 }}>Sign In</h2>

      <form onSubmit={handleEmailSignIn} style={{ display: "flex", flexDirection: "column", gap: 12, width: 300 }}>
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
          placeholder="Password"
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
            background: "#007ACC",
            color: "white",
            fontWeight: 600,
            borderRadius: 8,
            border: "2px solid black",
            cursor: "pointer"
          }}>
          Sign In
        </button>
      </form>

      <button
        onClick={handleGoogleLogin}
        style={{
          marginTop: 16,
          padding: "12px 20px",
          fontWeight: 600,
          borderRadius: 8,
          border: "2px solid black",
          background: "white",
          cursor: "pointer"
        }}>
        Sign In with Google
      </button>

      <p style={{ marginTop: 20, fontSize: 14 }}>
        Don't have an account?{" "}
        <span
          onClick={() => navigate("/signup")}
          style={{ color: "#007ACC", cursor: "pointer", textDecoration: "underline" }}>
          Create Account
        </span>
      </p>
    </div>
  );
}
