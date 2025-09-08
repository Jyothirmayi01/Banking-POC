import { useState } from "react";
import API from "../api";
 
export default function ViewAccount() {
  const [id, setId] = useState("");
  const [result, setResult] = useState(null);
 
  const fetchAccount = async () => {
    const res = await API.get(`http://localhost:8880/view?id=${id}`);
    setResult(res.data);
  };
 
  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold mb-4">View Account</h2>
      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter Account ID"
        className="p-2 border rounded mr-2"
      />
      <button
        onClick={fetchAccount}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Search
      </button>
 
      {result && (
        <div className="mt-6 bg-white p-4 shadow rounded">
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
 