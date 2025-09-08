import React, { useState } from "react";
import API from "../api";
 
export default function Withdraw() {
  const [form, setForm] = useState({ id: "", amount: "" });
 
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
 
  const handleWithdraw = async () => {
    try {
      const res = await API.post("/withdraw", {
        id: form.id,
        amount: parseFloat(form.amount),
      });
      alert(`Withdraw Successful! New Balance: ${res.data.newBalance}`);
    } catch {
      alert("Withdraw failed");
    }
  };
 
  return (
    <div>
      <h2>Withdraw</h2>
      <input type="text" name="id" placeholder="Account ID" value={form.id} onChange={handleChange} />
      <input type="number" name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} />
      <button onClick={handleWithdraw}>Withdraw</button>
    </div>
  );
}
 