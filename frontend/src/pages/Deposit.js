import { useState } from "react";
import API from "../api";
import AccountForm from "../components/AccountForm";
 
export default function Deposit() {
  const [result, setResult] = useState(null);
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      id: e.target.id.value,
      amount: parseFloat(e.target.amount.value),
    };
    const res = await API.post("/deposit", data);
    setResult(res.data);
  };
 
  return (
    <div>
      <h2 className="text-xl font-bold text-center mt-6">Deposit</h2>
      <AccountForm
        fields={[
          { label: "Account ID", name: "id" },
          { label: "Amount", name: "amount", type: "number" },
        ]}
        onSubmit={handleSubmit}
      />
      {result && <p className="text-center mt-4">{JSON.stringify(result)}</p>}
    </div>
  );
}
 