import { useState } from "react";
import API from "../api";
import AccountForm from "../components/AccountForm";
 
export default function CreateAccount() {
  const [result, setResult] = useState(null);
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      id: e.target.id.value,
      name: e.target.name.value,
      balance: parseFloat(e.target.balance.value),
    };
    const res = await API.post("/create", data);
    setResult(res.data);
  };
 
  return (
    <div>
      <h2 className="text-xl font-bold text-center mt-6">Create Account</h2>
      <AccountForm
        fields={[
          { label: "Account ID", name: "id" },
          { label: "Name", name: "name" },
          { label: "Initial Balance", name: "balance", type: "number" },
        ]}
        onSubmit={handleSubmit}
      />
      {result && (
        <p className="text-center mt-4 text-green-600">
          {JSON.stringify(result)}
        </p>
      )}
    </div>
  );
}
 