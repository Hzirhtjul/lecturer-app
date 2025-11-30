// src/components/SeatCard.jsx
import React from "react";
export default function SeatCard({ student }) {
  let colorClass = "bg-gray-500"; // default = not scanned / unknown

  if (student.status === "present") {
    colorClass = "bg-green-600";
  } else if (student.status === "absent") {
    colorClass = "bg-red-600";
  }

  return (
    <div className={`${colorClass} p-4 rounded-lg shadow-md text-white`}>
      <div className="font-bold text-lg">{student.table}</div>
      <div className="text-sm">{student.name}</div>
      <div className="text-xs opacity-80">{student.matric}</div>
    </div>
  );
}
