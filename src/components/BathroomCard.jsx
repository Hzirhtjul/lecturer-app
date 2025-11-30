// src/components/BathroomCard.jsx
import dayjs from "dayjs";
import React from "react";


export default function BathroomCard({ log }) {
  const isOut = !log.inTime;           // still outside if no inTime
  const cardColor = isOut ? "bg-red-600" : "bg-gray-700";

  // time difference: how many minutes ago
  const refTime = isOut ? log.outTime : log.inTime;
  let minutesAgo = "";

  if (refTime && refTime.toDate) {
    const diff = dayjs().diff(dayjs(refTime.toDate()), "minute");
    minutesAgo = `${diff} min ago`;
  }

  return (
    <div className={`${cardColor} p-4 rounded-lg text-white rounded-lg`}>
      <div className="font-bold">{log.name}</div>
      <div className="text-sm opacity-80">{log.matric}</div>

      <div className="mt-2 text-sm">
        {isOut ? (
          <>
            <div>Out: {dayjs(log.outTime.toDate()).format("h:mm A")}</div>
            <div className="font-semibold">{minutesAgo}</div>
          </>
        ) : (
          <>
            <div>Out: {dayjs(log.outTime.toDate()).format("h:mm A")}</div>
            <div>In: {dayjs(log.inTime.toDate()).format("h:mm A")}</div>
            <div className="opacity-80 text-xs">{minutesAgo}</div>
          </>
        )}
      </div>
    </div>
  );
}
