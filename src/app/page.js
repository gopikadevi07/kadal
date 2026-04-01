"use client";

import { useState } from "react";

export default function Home() {
  const [danger, setDanger] = useState(false);
  const [imbl, setImbl] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] flex items-center justify-center">
      
      <div className="w-[350px] h-[650px] bg-white rounded-3xl shadow-2xl p-5 flex flex-col">
        
        {/* Header */}
        <h1 className="text-xl font-bold text-center mb-3 text-[#0f172a]">
          🌊 Kadal
        </h1>

        {/* Map */}
<div className="relative bg-[#0f172a] rounded-xl h-36 mb-3 overflow-hidden">

  {/* Grid lines */}
  <div className="absolute inset-0 opacity-20">
    <div className="w-full h-full grid grid-cols-6 grid-rows-4">
      {[...Array(24)].map((_, i) => (
        <div key={i} className="border border-white"></div>
      ))}
    </div>
  </div>

  {/* IMBL Line */}
  <div className="absolute top-0 bottom-0 left-2/3 w-1 bg-red-500">
    <span className="absolute top-1 text-[10px] text-red-400 -left-6">
      IMBL
    </span>
  </div>

  {/* Boat */}
  <div
    className={`absolute text-lg ${
      imbl ? "left-[70%]" : "left-[40%]"
    } top-[50%] transition-all duration-500`}
  >
    ⚓
  </div>

  {/* Label */}
  <div className="absolute bottom-1 left-2 text-[10px] text-gray-300">
    Live Marine Map
  </div>
</div>
        {/* Status */}
        <div className={`p-3 rounded-xl text-center mb-3 ${
          danger || imbl ? "bg-red-100" : "bg-blue-100"
        }`}>
          <p className={`font-semibold ${
            danger || imbl ? "text-red-700" : "text-[#0f172a]"
          }`}>
            {danger || imbl ? "DANGER ⚠️" : "SAFE ✅"}
          </p>
        </div>

        {/* Data */}
        <div className="space-y-1 text-sm text-[#1e293b]">
          <p>📍 Location: {imbl ? "Near IMBL Boundary" : "Safe Zone"}</p>
          <p>🌦 Weather: {danger ? "Storm Detected" : "Stable"}</p>
          <p>⚓ Tilt: {danger ? "Abnormal" : "Normal"}</p>
        </div>

        {/* Alerts */}
        <div className="mt-4 bg-gray-100 p-3 rounded-xl text-sm">
          <p className="font-semibold mb-1 text-[#0f172a]">Alerts</p>

          {danger && (
            <p className="text-red-600">
              ⚠️ Micro-storm detected! Avoid area!
            </p>
          )}

          {imbl && (
            <p className="text-red-700">
              🚫 IMBL Crossing Alert! Move back immediately!
            </p>
          )}

          {!danger && !imbl && (
            <p className="text-green-600">No current alerts</p>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-auto space-y-2">
          <button
            onClick={() => setDanger(!danger)}
            className="w-full bg-[#0f172a] text-white py-2 rounded-xl"
          >
            Toggle Storm
          </button>

          <button
            onClick={() => setImbl(!imbl)}
            className="w-full bg-red-600 text-white py-2 rounded-xl"
          >
            Toggle IMBL Alert
          </button>
        </div>

      </div>
    </div>
  );
}