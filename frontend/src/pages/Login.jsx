import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import React from "react";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <main className="form-page">
      <form className="form-card" onSubmit={submit}>
        <h1>Login</h1>
        {error && <p className="error">{error}</p>}
        <input placeholder="Email" type="email" required
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Password" type="password" required
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="btn">Login</button>
        <p>New user? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  );
}
