import React, { useState } from "react";
import { post } from "./api";

export default function VolunteerForm({ cityId, onLogged }) {
  const [type, setType] = useState("cleanup");
  const [hours, setHours] = useState(1);
  const [notes, setNotes] = useState("");
  const [msg, setMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    const payload = { type, hours: Number(hours), notes, cityId };
    try {
      await post("/api/volunteer", payload).catch(() => {});
    } catch {}
    onLogged?.({ type, hours: Number(hours) });
    setMsg("Volunteer hours logged! (+city impact)");
    setNotes("");
    setHours(1);
  }

  return (
    <form onSubmit={submit} className="card" style={{ background: "#ffffff", border: "2px solid black" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 20 }}></span>
        <h3 style={{ margin: 0 }}>Volunteer</h3>
      </div>

      <div className="grid grid-cols-2" style={{ marginTop: 12, gap: 8 }}>
        <select
          className="select-input"
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ width: "100%" }}
        >
          <option value="cleanup">Park/Beach Cleanup</option>
          <option value="tree_planting">Tree Planting</option>
          <option value="food_bank">Food Bank</option>
          <option value="recycling_drive">Recycling Drive</option>
          <option value="other">Other</option>
        </select>

        <input
          className="select-input"
          type="number"
          min="1"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          style={{ width: "100%" }}
          placeholder="Hours"
          required
        />
      </div>

      <input
        className="select-input"
        style={{ marginTop: 8, width: "100%" }}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Notes (optional)"
      />

      <div style={{ marginTop: 12, display: "flex", gap: 8, alignItems: "center" }}>
        <button className="btn btn-secondary" type="submit">Log Hours</button>
        {msg && <span style={{ fontSize: 12, color: "#0F766E" }}>{msg}</span>}
      </div>
    </form>
  );
}
