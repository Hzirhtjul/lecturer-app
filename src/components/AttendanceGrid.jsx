// src/components/AttendanceGrid.jsx
import React from "react";
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import SearchBar from "./SearchBar";
import SeatCard from "./SeatCard";

export default function AttendanceGrid() {
  const [students, setStudents] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "liveAttendance"), (snap) => {
      setStudents(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  const filtered = students.filter((s) =>
    [s.name, s.matric, s.table]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-3">Hall Seating Status</h1>

      <SearchBar setQuery={setQuery} />

      <div className="mb-4">
        <h2 className="text-xl font-bold">CS101: Intro to Computing</h2>
        <p className="text-sm opacity-80">Main Exam Hall A</p>
      </div>

      

      <div className="grid grid-cols-2 gap-4 mt-4">
        {filtered.map((s) => (
          <SeatCard key={s.id} student={s} />
        ))}
      </div>
    </div>
  );
}
