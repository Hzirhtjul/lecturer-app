import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import BathroomCard from "../components/BathroomCard";
import LoadingSpinner from "../components/LoadingSpinner";

export default function BathroomLog() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "liveBathroomLog"), (snap) => {
      setLogs(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);  
    });
    return unsub;
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-3">Bathroom Log (Live)</h1>

      <div className="flex flex-col gap-3 mt-4">
        {logs.map((log) => (
          <BathroomCard key={log.id} log={log} />
        ))}
      </div>
    </div>
  );
}
