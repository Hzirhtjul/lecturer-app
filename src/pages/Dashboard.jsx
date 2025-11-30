// src/pages/Dashboard.jsx
import React from "react";
import { useState } from "react";
import SeatMonitoring from "./SeatMonitoring";
import BathroomLog from "./BathroomLog";
import BottomNav from "../components/BottomNav";
import logo from "../assets/logos.png"; // Import logo

export default function Dashboard() {
  const [tab, setTab] = useState("seats");

  return (
    <div className="bg-gray-900 text-white h-screen flex flex-col">
      
      {/* Top Bar with logo */}
      <div className="flex justify-between items-center p-4 bg-gray-900">
        <h1 className="text-xl font-bold">PalmPass Lecturer Panel</h1>
        <img src={logo} alt="logo" className="w-16 h-16 rounded-md" />
      </div>

      <div className="flex-1 overflow-y-auto">
        {tab === "seats" && <SeatMonitoring />}
        {tab === "bathroom" && <BathroomLog />}
      </div>

      <BottomNav tab={tab} setTab={setTab} />
    </div>
  );
}
