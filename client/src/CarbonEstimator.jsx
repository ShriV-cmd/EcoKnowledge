import React, { useEffect, useRef, useState } from "react";
import { post } from "./api";

const fallbackEstimate = (kwh, miles, meals) =>
  Math.round(kwh * 0.42 + miles * 0.404 + meals * 2.5);

export default function CarbonEstimator({ cityId, onImproved }) {
  const [kwh, setKwh] = useState(300);
  const [miles, setMiles] = useState(200);
  const [meals, setMeals] = useState(20);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const animRef = useRef(null);

  const tips = [
    { when: kwh > 400, text: "High electricity use — consider LED bulbs & thermostat (−10%)." },
    { when: miles > 400, text: "Driving a lot — carpool or combine errands (−15%)." },
    { when: meals > 25, text: "Many meat meals — try plant-based swaps (−8%)." },
    { when: kwh <= 250, text: "Efficient electricity usage — keep it up!" },
    { when: miles <= 150, text: "Low driving — great for air quality." }
  ].filter(t => t.when).slice(0, 3);

  function animateThenShow(value) {
    setProgress(0);
    if (animRef.current) cancelAnimationFrame(animRef.current);
    const start = performance.now();
    const dur = 900;
    const step = (ts) => {
      const t = Math.min(1, (ts - start) / dur);
      setProgress(Math.round(t * 100));
      if (t < 1) animRef.current = requestAnimationFrame(step);
      else setResult(value);
    };
    animRef.current = requestAnimationFrame(step);
  }

  async function submit(e) {
    e.preventDefault();
    setResult(null);
    try {
      const out = await post("/api/carbon/estimate", {
        electric_kwh: Number(kwh),
        car_miles: Number(miles),
        meat_meals: Number(meals),
        cityId
      }).catch(() => null);
      const estimate = out?.ok && typeof out.kg_co2e_month === "number"
        ? Math.round(out.kg_co2e_month)
        : fallbackEstimate(Number(kwh), Number(miles), Number(meals));
      animateThenShow(estimate);
      const saved = Math.max(0, 350 - estimate);
      onImproved?.({ savedKg: saved });
    } catch {
      const estimate = fallbackEstimate(Number(kwh), Number(miles), Number(meals));
      animateThenShow(estimate);
    }
  }

  const radius = 36, stroke = 8;
  const C = 2 * Math.PI * radius;
  const offset = C - (progress / 100) * C;

  return (
    <form onSubmit={submit} className="card" style={{ background: "#ffffff", border: "2px solid black" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 20 }}></span>
        <h3 style={{ margin: 0 }}>Carbon Quick Estimate</h3>
      </div>

      <div className="grid grid-cols-3" style={{ marginTop: 12, gap: 8 }}>
        <input className="select-input" type="number" min="0" value={kwh} onChange={(e)=>setKwh(e.target.value)} placeholder="kWh / month" />
        <input className="select-input" type="number" min="0" value={miles} onChange={(e)=>setMiles(e.target.value)} placeholder="Miles / month" />
        <input className="select-input" type="number" min="0" value={meals} onChange={(e)=>setMeals(e.target.value)} placeholder="Meat meals / month" />
      </div>

      <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 12 }}>
        <button className="btn btn-primary" type="submit">Calculate</button>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} stroke="#E5E7EB" strokeWidth={stroke} fill="none" />
          <circle
            cx="50" cy="50" r={radius}
            stroke="#00C2FF" strokeWidth={stroke} fill="none"
            strokeDasharray={C} strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 120ms linear" }}
          />
          <text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="700">{progress}%</text>
        </svg>
      </div>

      {result !== null && (
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 14, color: "#334155" }}>Estimated monthly footprint:</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{result} kg CO₂e</div>
        </div>
      )}

      {tips.length > 0 && (
        <ul style={{ marginTop: 8, paddingLeft: 18, color: "#475569", fontSize: 13 }}>
          {tips.map((t, i) => <li key={i}>{t.text}</li>)}
        </ul>
      )}
    </form>
  );
}
