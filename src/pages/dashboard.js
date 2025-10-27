"use client";
import React from "react";
import { useRouter } from "next/router";

export default function Dashboard() {
  const router = useRouter();

  return (
    <main className="page">
      {/* Navbar */}
      <nav className="nav">
        <div className="brand">2AMOVIES</div>

        <div className="links">
          <a href="#">Home</a>
          <a href="#">Genre</a>
          <a href="#">Country</a>
          <a href="#">Movies</a>
          <a href="#">TV Shows</a>
          <a href="#">Top IMDB</a>
          <a href="#">Android App</a>
        </div>

        <div className="controls">
          <input className="search" type="text" placeholder="Enter keywords..." />
          <button className="iconBtn" aria-label="search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
            </svg>
          </button>
          <button className="loginBtn" onClick={() => router.push("/login")}>Login</button>
        </div>
      </nav>

      {/* Main Section */}
      <section className="hero">
        <h1 className="heroTitle">2AMOVIES</h1>
        <p className="lead">
          <strong>2AMovies</strong> is one of the best sites to watch movies online for free.
          We give access to thousands of movies and TV series in high quality with no
          registration required.
        </p>

        <div className="shareRow">
          <button className="share blue">👍 13k</button>
          <button className="share gray">✖️ 44.8k</button>
          <button className="share green">🟢 54.5k</button>
          <button className="share sky">💬 36k</button>
          <button className="share orange">🔺 1.8k</button>
          <button className="share light">📤</button>
        </div>

        <button className="cta" onClick={() => router.push("/")}>Go to homepage</button>

        <div className="info">
          <h2>Watch Movies Online Free</h2>
          <p>
            It is time to cut the cord — thousands of movies and TV shows are available
            on 2AMovies for free users. Enjoy content with a modern, responsive UI.
          </p>
        </div>
      </section>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: linear-gradient(180deg,#071024 0%, #031022 100%);
          color: #dfe8f4;
          display: flex;
          flex-direction: column;
          align-items: center;
          font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial;
        }
        .nav {
          width: 100%;
          max-width: 1200px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .brand {
          font-weight: 800;
          font-size: 24px;
          color: #06b6d4;
        }
        .links {
          display: flex;
          gap: 18px;
          align-items: center;
        }
        .links a {
          color: #9aa4b2;
          text-decoration: none;
          font-size: 14px;
        }
        .links a:hover { color: #06b6d4; }
        .controls {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .search {
          background: #0b1220;
          border: 1px solid rgba(255,255,255,0.03);
          color: #cbd5e1;
          padding: 8px 12px;
          border-radius: 999px;
          width: 220px;
          outline: none;
        }
        .iconBtn {
          background: #111827;
          border: none;
          padding: 8px;
          border-radius: 999px;
          color: #cbd5e1;
          display: grid;
          place-items: center;
          cursor: pointer;
        }
        .loginBtn {
          background: #06b6d4;
          color: #000;
          padding: 8px 14px;
          border-radius: 999px;
          border: none;
          font-weight: 700;
          cursor: pointer;
        }

        .hero {
          max-width: 940px;
          text-align: center;
          margin: 48px 20px;
          padding: 24px;
        }
        .heroTitle {
          font-size: 56px;
          color: #06b6d4;
          margin: 0 0 18px 0;
        }
        .lead {
          color: #9aa4b2;
          max-width: 760px;
          margin: 0 auto 22px auto;
          line-height: 1.5;
        }
        .shareRow {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
          margin: 18px 0;
        }
        .share {
          padding: 8px 12px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          color: white;
          font-weight: 700;
        }
        .share.blue { background: #2563eb; }
        .share.gray { background: #374151; }
        .share.green { background: #16a34a; }
        .share.sky { background: #0ea5a4; }
        .share.orange { background: #f97316; }
        .share.light { background: #38bdf8; color: #000; }

        .cta {
          margin-top: 10px;
          background: transparent;
          border: 1px solid #06b6d4;
          color: #06b6d4;
          padding: 10px 18px;
          border-radius: 8px;
          cursor: pointer;
          transition: background .15s, color .15s;
        }
        .cta:hover {
          background: #06b6d4;
          color: #001;
        }

        .info {
          margin-top: 40px;
          color: #9aa4b2;
          max-width: 760px;
          text-align: left;
        }
        .info h2 { color: #e6eef8; margin-bottom: 8px; }

        @media (max-width: 768px) {
          .links { display: none; }
          .search { width: 140px; }
          .heroTitle { font-size: 40px; }
          .nav { padding: 14px 16px; }
        }
      `}</style>
    </main>
  );
}