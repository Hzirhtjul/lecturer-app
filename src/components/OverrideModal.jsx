import { updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import React from "react";


export default function OverrideModal({ student, close }) {
  const markPresent = async () => {
    await updateDoc(doc(db, "liveAttendance", student.id), {
      status: "present",
    });
    close();
  };

  const markAbsent = async () => {
    await updateDoc(doc(db, "liveAttendance", student.id), {
      status: "absent",
    });
    close();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 text-white p-6 rounded-xl w-80 shadow-lg">
        <h2 className="text-lg font-bold mb-2">Override Attendance</h2>

        <p className="text-sm opacity-80">{student.name}</p>
        <p className="text-sm opacity-80 mb-4">
          {student.matric} • {student.table}
        </p>

        <div className="flex flex-col gap-3">
          <button
            className="bg-green-600 py-2 rounded-lg font-semibold"
            onClick={markPresent}
          >
            Mark Present
          </button>

          <button
            className="bg-red-600 py-2 rounded-lg font-semibold"
            onClick={markAbsent}
          >
            Mark Absent
          </button>

          <button
            className="bg-gray-600 py-2 rounded-lg font-semibold"
            onClick={close}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
