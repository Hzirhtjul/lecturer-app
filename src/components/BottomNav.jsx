import React from "react";

export default function BottomNav({ tab, setTab }) {
  return (
    <div className="bg-gray-800 p-3 flex justify-around text-white">
      <button
        className={tab === "seats" ? "font-bold text-blue-400" : ""}
        onClick={() => setTab("seats")}
      >
        Seat Monitoring
      </button>

      <button
        className={tab === "bathroom" ? "font-bold text-blue-400" : ""}
        onClick={() => setTab("bathroom")}
      >
        Bathroom Log
      </button>
    </div>
  );
}
