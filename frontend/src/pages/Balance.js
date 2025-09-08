import { useState } from "react";
import API from "../api";
 
export default function Balance() {
  const [id, setId] = useState("");
  const [result, setResult] = useState(null);
 
  const fetchBalance = async () => {
    const res = await API.get(`/balance?id=${id}`);
    setResult(res.data);
  };
 
  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold mb-4">Check Balance</h2>
      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter Account ID"
        className="p-2 border rounded mr-2"
      />
      <button
        onClick={fetchBalance}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Check
      </button>
 
      {result && (
        <div className="mt-6 bg-white p-4 shadow rounded">
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
 
 