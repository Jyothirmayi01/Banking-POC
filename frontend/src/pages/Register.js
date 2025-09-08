import React, { useState } from "react";
import API from "../api";
 
export default function Register() {
  const [form, setForm] = useState({ username: "", password: "", email: "" });
 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await API.post("/register", form);
      alert("User Registered Successfully!");
    } catch (err) {
      alert("Registration failed!");
    }
  };
 
  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email (optional)"
          value={form.email}
          onChange={handleChange}
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
 