"use client";
import React, { useState } from "react";
import { useRouter } from "next/router";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password) {
      setError("Please complete all fields.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Registration failed.');
        return;
      }

      localStorage.setItem("authUser", JSON.stringify({ id: data.id, name: data.name, email: data.email }));
      router.push("/dashboard");
    } catch (err) {
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <main className="page">
      <form className="card" onSubmit={handleSubmit} noValidate>
        <h2 className="title">Create account</h2>

        <label className="field">
          <span className="labelText">Name</span>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <label className="field">
          <span className="labelText">Email</span>
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
        </label>

        <label className="field">
          <span className="labelText">Password</span>
          <input className="input" value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
        </label>

        <label className="field">
          <span className="labelText">Confirm password</span>
          <input className="input" value={confirm} onChange={(e) => setConfirm(e.target.value)} type="password" />
        </label>

        {error && <div className="error">{error}</div>}

        <div className="actions">
          <button type="submit" className="btn primary">Sign up</button>
          <button type="button" className="btn ghost" onClick={() => router.push("/")}>Back to login</button>
        </div>
      </form>

      <style jsx>{`
        .page {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 32px;
          background: radial-gradient(circle at 10% 10%, rgba(124,58,237,0.08), transparent 8%),
                      radial-gradient(circle at 90% 90%, rgba(6,182,212,0.06), transparent 8%),
                      linear-gradient(180deg, #071024 0%, #031022 100%);
          font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial;
          color: #e6eef8;
        }
        .card {
          width: 100%;
          max-width: 480px;
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border: 1px solid rgba(255,255,255,0.04);
          padding: 28px;
          border-radius: 12px;
          box-shadow: 0 8px 30px rgba(2,6,23,0.6);
        }
        .title { margin: 0 0 14px 0; font-size: 20px; font-weight: 700; }
        .field { margin-bottom: 12px; display:block; }
        .labelText { display:block; font-size:12px; color:#9aa4b2; margin-bottom:6px; }
        .input {
          width:100%; padding:10px 12px; border-radius:8px;
          background: rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.04);
          color:#e6eef8; outline:none;
        }
        .input:focus { box-shadow:0 6px 18px rgba(124,58,237,0.12); border-color:rgba(124,58,237,0.9); }
        .error { color:#ffb4b4; margin:8px 0; font-size:13px; }
        .actions { display:flex; gap:10px; margin-top:12px; }
        .btn { flex:1; padding:10px 14px; border-radius:8px; cursor:pointer; font-weight:600; }
        .btn.primary { background: linear-gradient(90deg,#7c3aed,#06b6d4); color:white; }
        .btn.ghost { background: rgba(255,255,255,0.02); color:#cbd5e1; border:1px solid rgba(255,255,255,0.04); }

        @media (max-width:480px) {
          .card { padding:20px; }
          .actions { flex-direction: column; }
        }
      `}</style>
    </main>
  );
}