import React, { useState } from "react";
import { post } from "./api";

export default function DonateForm({ cityId, onLogged }) {
  const [type, setType] = useState("food");
  const [amount, setAmount] = useState(1);
  const [notes, setNotes] = useState("");
  const [msg, setMsg] = useState("");

  const isMoney = type === "money";

  async function submit(e) {
    e.preventDefault();
    setMsg("");
    const payload = { type, amount: Number(amount), notes, cityId };
    try {
      await post("/api/donate", payload).catch(() => {});
    } catch {}
    onLogged?.({ type, amount: Number(amount) });
    setMsg("Donation logged! (+city impact)");
    setAmount(1);
    setNotes("");
  }

  return (
    <form onSubmit={submit} className="card" style={{ background: "#ffffff", border: "2px solid black" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 20 }}></span>
        <h3 style={{ margin: 0 }}>Donate</h3>
      </div>

      <div className="grid grid-cols-2" style={{ marginTop: 12, gap: 8 }}>
        <select
          className="select-input"
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ width: "100%" }}
        >
          <option value="food">Food</option>
          <option value="clothes">Clothes</option>
          <option value="money">Money</option>
          <option value="other">Other</option>
        </select>

        <div style={{ position: "relative" }}>
          {isMoney && (
            <span style={{ position: "absolute", left: 10, top: 7, fontWeight: 700 }}>$</span>
          )}
          <input
            className="select-input"
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ width: "100%", paddingLeft: isMoney ? 24 : 8 }}
            placeholder={isMoney ? "Amount (USD)" : "Items / Units"}
            required
          />
        </div>
      </div>

      <input
        className="select-input"
        style={{ marginTop: 8, width: "100%" }}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Notes (optional)"
      />

      <div style={{ marginTop: 12, display: "flex", gap: 8, alignItems: "center" }}>
        <button className="btn btn-primary" type="submit">Log Donation</button>
        {msg && <span style={{ fontSize: 12, color: "#0F766E" }}>{msg}</span>}
      </div>
    </form>
  );
}
