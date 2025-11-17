"use client";
import React, { useState } from "react";
import { useRouter } from "next/router";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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

    setIsLoading(true);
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
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page">
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="logo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          2AWatchList
        </motion.div>

        <motion.form
          className="card"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h1 className="title">Create account</h1>
          <p className="subtitle">Start building your watchlist</p>

          <div className="form-content">
            <label className="field">
              <span className="labelText">Full name</span>
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="John Doe"
                required
              />
            </label>

            <label className="field">
              <span className="labelText">Email address</span>
              <input
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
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
                autoComplete="new-password"
                placeholder="••••••••"
                required
              />
            </label>

            <label className="field">
              <span className="labelText">Confirm password</span>
              <input
                className="input"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                required
              />
            </label>

            {error && (
              <motion.div
                className="error"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.div>
            )}

            <motion.button
              type="submit"
              className="btn primary"
              disabled={isLoading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {isLoading ? "Creating account..." : "Create account"}
            </motion.button>

            <div className="divider">
              <span>or</span>
            </div>

            <button
              type="button"
              className="btn secondary"
              onClick={() => router.push("/")}
            >
              Back to sign in
            </button>
          </div>
        </motion.form>
      </motion.div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: radial-gradient(ellipse at top, #1a1f35 0%, #0a0e1a 100%);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        }

        .container {
          width: 100%;
          max-width: 440px;
        }

        .logo {
          text-align: center;
          font-size: 28px;
          font-weight: 800;
          background: linear-gradient(135deg, #06b6d4 0%, #7c3aed 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 32px;
          letter-spacing: -0.5px;
        }

        .card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        }

        .title {
          margin: 0 0 8px 0;
          font-size: 26px;
          font-weight: 700;
          color: #f8fafc;
          letter-spacing: -0.5px;
        }

        .subtitle {
          margin: 0 0 32px 0;
          font-size: 15px;
          color: #94a3b8;
          font-weight: 400;
        }

        .form-content {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .labelText {
          font-size: 13px;
          font-weight: 500;
          color: #cbd5e1;
          letter-spacing: 0.2px;
        }

        .input {
          width: 100%;
          padding: 12px 16px;
          border-radius: 10px;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.06);
          color: #f8fafc;
          font-size: 15px;
          outline: none;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .input::placeholder {
          color: #64748b;
        }

        .input:focus {
          background: rgba(15, 23, 42, 0.8);
          border-color: #06b6d4;
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
        }

        .input:hover:not(:focus) {
          border-color: rgba(255, 255, 255, 0.12);
        }

        .error {
          padding: 12px 16px;
          border-radius: 8px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #fca5a5;
          font-size: 14px;
          line-height: 1.5;
        }

        .btn {
          width: 100%;
          padding: 13px 20px;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          letter-spacing: 0.3px;
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn.primary {
          background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);
          color: white;
          box-shadow: 0 4px 14px rgba(6, 182, 212, 0.3);
        }

        .btn.primary:hover:not(:disabled) {
          box-shadow: 0 6px 20px rgba(6, 182, 212, 0.4);
          transform: translateY(-1px);
        }

        .btn.secondary {
          background: rgba(255, 255, 255, 0.04);
          color: #cbd5e1;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .btn.secondary:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.12);
        }

        .divider {
          display: flex;
          align-items: center;
          text-align: center;
          color: #64748b;
          font-size: 13px;
          margin: 4px 0;
        }

        .divider::before,
        .divider::after {
          content: "";
          flex: 1;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .divider span {
          padding: 0 16px;
        }

        @media (max-width: 480px) {
          .card {
            padding: 32px 24px;
          }

          .logo {
            font-size: 24px;
            margin-bottom: 24px;
          }

          .title {
            font-size: 24px;
          }
        }
      `}</style>
    </main>
  );
}
