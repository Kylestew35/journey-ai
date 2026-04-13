"use client";

import { useState } from "react";

export default function TripForm() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [days, setDays] = useState(3);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const submit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    const res = await fetch("/api/plan", {
      method: "POST",
      body: JSON.stringify({ start, end, days }),
    });

    const data = await res.json();
    setResult(data.plan);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white/80 backdrop-blur-md p-8 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-3xl font-bold text-center mb-6 text-blue-700">
        JourneyAI Road Trip Planner
      </h2>

      <form onSubmit={submit} className="space-y-4">
        <input
          type="text"
          placeholder="Starting location..."
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="w-full p-3 rounded-lg border"
          required
        />

        <input
          type="text"
          placeholder="Destination..."
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          className="w-full p-3 rounded-lg border"
          required
        />

        <div>
          <label className="font-semibold">Trip Length (days)</label>
          <input
            type="range"
            min="1"
            max="14"
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-center text-lg font-bold">{days} days</p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold"
        >
          {loading ? "Planning..." : "Plan My Trip"}
        </button>
      </form>

      {result && (
        <div className="mt-8 p-6 bg-gray-50 rounded-lg border whitespace-pre-wrap">
          {result}
        </div>
      )}
    </div>
  );
}
