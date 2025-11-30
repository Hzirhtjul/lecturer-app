import React from "react";

export default function SearchBar({ setQuery }) {
  return (
    <input
      type="text"
      placeholder="Search by Name, Table, Matric..."
      className="w-full p-3 bg-gray-700 text-white rounded"
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
