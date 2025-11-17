"use client";
import React, { useState } from "react";
import { useRouter } from "next/router";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Invalid email or password.');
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
        <h2 className="title">Welcome to 2AWatchList</h2>

        <label className="field">
          <span className="labelText">Email</span>
          <input
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            autoComplete="email"
            required
          />
        </label>

        <label className="field">
          <span className="labelText">Password</span>
          <input
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoComplete="current-password"
            required
          />
        </label>

        {error && <div className="error">{error}</div>}

        <div className="actions">
          <button type="submit" className="btn primary">Login</button>
          <button type="button" className="btn ghost" onClick={() => router.push("/register")}>
            Create account
          </button>
        </div>
      </form>

      <style jsx>{`
        .page {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 32px;
          background: linear-gradient(180deg, #0f172a 0%, #071024 100%);
          font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial;
        }
        .card {
          width: 100%;
          max-width: 420px;
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border: 1px solid rgba(255,255,255,0.04);
          padding: 28px;
          border-radius: 12px;
          color: #e6eef8;
          box-shadow: 0 10px 30px rgba(2,6,23,0.6);
        }
        .title {
          margin: 0 0 18px 0;
          font-size: 20px;
          font-weight: 700;
        }
        .field {
          display: block;
          margin-bottom: 12px;
        }
        .labelText {
          display: block;
          font-size: 12px;
          color: #9aa4b2;
          margin-bottom: 6px;
        }
        .input {
          width: 100%;
          padding: 10px 12px;
          border-radius: 8px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.04);
          color: #e6eef8;
          outline: none;
          transition: box-shadow .15s, border-color .15s;
        }
        .input:focus {
          box-shadow: 0 4px 14px rgba(124,58,237,0.12);
          border-color: rgba(124,58,237,0.9);
        }
        .error {
          color: #ffb4b4;
          margin: 8px 0;
          font-size: 13px;
        }
        .actions {
          display: flex;
          gap: 10px;
          margin-top: 12px;
        }
        .btn {
          flex: 1;
          padding: 10px 14px;
          border-radius: 8px;
          cursor: pointer;
          border: 1px solid transparent;
          font-weight: 600;
        }
        .btn.primary {
          background: linear-gradient(90deg, #7c3aed, #06b6d4);
          color: white;
        }
        .btn.ghost {
          background: rgba(255,255,255,0.02);
          color: #cbd5e1;
          border: 1px solid rgba(255,255,255,0.04);
        }

        @media (max-width: 480px) {
          .card { padding: 20px; }
          .actions { flex-direction: column; }
        }
      `}</style>
    </main>
  );
}