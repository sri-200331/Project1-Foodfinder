import  { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import React from "react";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <main className="form-page">
      <form className="form-card" onSubmit={submit}>
        <h1>Create Account</h1>
        {error && <p className="error">{error}</p>}
        <input placeholder="Name" required
          onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" type="email" required
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Password (minimum 6 characters)" type="password" minLength="6" required
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="btn">Register</button>
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </main>
  );
}
