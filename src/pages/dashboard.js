"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [authUser, setAuthUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("authUser") || "null");
    if (!user) {
      router.push("/");
      return;
    }
    setAuthUser(user);
    loadWatchlist();
  }, []);

  const loadWatchlist = async () => {
    try {
      const response = await fetch('/api/watchlist', {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setWatchlist(data);
      } else if (response.status === 401) {
        router.push("/");
      }
    } catch (error) {
      console.error("Error loading watchlist:", error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/movies/search?query=${encodeURIComponent(searchQuery)}`);
      if (response.ok) {
        const data = await response.json();
        setSearchResults(data.results || []);
      }
    } catch (error) {
      console.error("Error searching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const addToWatchlist = async (movie) => {
    const isInWatchlist = watchlist.some(item => item.movieId === movie.id);
    if (isInWatchlist) return;

    try {
      const response = await fetch('/api/watchlist', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          movieId: movie.id,
          title: movie.title,
          posterPath: movie.poster_path,
          releaseDate: movie.release_date,
          rating: Math.round(movie.vote_average * 10),
        }),
      });

      if (response.ok) {
        const newItem = await response.json();
        setWatchlist([...watchlist, newItem]);
      } else if (response.status === 401) {
        router.push("/");
      }
    } catch (error) {
      console.error("Error adding to watchlist:", error);
    }
  };

  const removeFromWatchlist = async (itemId) => {
    try {
      const response = await fetch(`/api/watchlist?id=${itemId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.ok) {
        setWatchlist(watchlist.filter(item => item.id !== itemId));
      } else if (response.status === 401) {
        router.push("/");
      }
    } catch (error) {
      console.error("Error removing from watchlist:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authUser");
    router.push("/");
  };

  return (
    <main className="page">
      <motion.nav 
        className="nav"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="brand">
          <span className="brandText">2AWatchList</span>
        </div>

        <div className="controls">
          {authUser && <span className="username">Welcome, {authUser.name}</span>}
          <motion.button 
            className="logoutBtn" 
            onClick={handleLogout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Logout
          </motion.button>
        </div>
      </motion.nav>

      <section className="container">
        <motion.div 
          className="header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="title">Discover & Track</h1>
          <p className="subtitle">Search movies and create your personal watchlist</p>
        </motion.div>

        <motion.form 
          onSubmit={handleSearch} 
          className="searchBar"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="searchInputWrapper">
            <svg className="searchIcon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input
              className="searchInput"
              type="text"
              placeholder="Search movies by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <motion.button 
            type="submit" 
            className="searchBtn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </motion.button>
        </motion.form>

        {loading && (
          <motion.div 
            className="loadingState"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="loadingSpinner"></div>
            <p>Searching for movies...</p>
          </motion.div>
        )}

        {!loading && searchQuery && searchResults.length === 0 && (
          <motion.div 
            className="emptyState"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="emptyIcon">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
            <h3>No movies found</h3>
            <p>Try searching with a different title</p>
          </motion.div>
        )}

        {searchResults.length > 0 && (
          <motion.div 
            className="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {searchResults.map((movie, index) => {
              const isInWatchlist = watchlist.some(item => item.movieId === movie.id);
              return (
                <motion.div 
                  key={movie.id} 
                  className="movieCard"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                >
                  {movie.poster_path && (
                    <img
                      src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
                      alt={movie.title}
                      className="poster"
                    />
                  )}
                  <div className="cardContent">
                    <h3 className="movieTitle">{movie.title}</h3>
                    <div className="meta">
                      <span className="year">{movie.release_date?.split('-')[0] || 'N/A'}</span>
                      <span className="rating">⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</span>
                    </div>
                    <motion.button
                      className={`addBtn ${isInWatchlist ? 'added' : ''}`}
                      onClick={() => addToWatchlist(movie)}
                      disabled={isInWatchlist}
                      whileHover={!isInWatchlist ? { scale: 1.05 } : {}}
                      whileTap={!isInWatchlist ? { scale: 0.95 } : {}}
                    >
                      {isInWatchlist ? '✓ In Watchlist' : '+ Add to Watchlist'}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {watchlist.length > 0 && (
          <motion.div 
            className="watchlistSection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="sectionTitle">My Watchlist ({watchlist.length})</h2>
            <div className="grid">
              {watchlist.map((item, index) => (
                <motion.div 
                  key={item.id} 
                  className="movieCard"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                >
                  {item.posterPath && (
                    <img
                      src={`https://image.tmdb.org/t/p/w342${item.posterPath}`}
                      alt={item.title}
                      className="poster"
                    />
                  )}
                  <div className="cardContent">
                    <h3 className="movieTitle">{item.title}</h3>
                    <div className="meta">
                      <span className="year">{item.releaseDate?.split('-')[0] || 'N/A'}</span>
                      {item.rating && <span className="rating">⭐ {(item.rating / 10).toFixed(1)}</span>}
                    </div>
                    <motion.button
                      className="removeBtn"
                      onClick={() => removeFromWatchlist(item.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      ✕ Remove
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </section>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: #0a0f1e;
          color: #e6eef8;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
        }
        .nav {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 16px 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .brand {
          font-weight: 800;
          font-size: 24px;
          background: linear-gradient(135deg, #06b6d4, #7c3aed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .controls {
          display: flex;
          gap: 16px;
          align-items: center;
        }
        .username {
          color: #9aa4b2;
          font-size: 14px;
        }
        .logoutBtn {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
          color: #cbd5e1;
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.2s;
        }
        .logoutBtn:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.12);
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 48px 32px;
        }
        .header {
          text-align: center;
          margin-bottom: 40px;
        }
        .title {
          font-size: 48px;
          font-weight: 800;
          margin: 0 0 12px 0;
          background: linear-gradient(135deg, #fff, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .subtitle {
          color: #9aa4b2;
          font-size: 18px;
          margin: 0;
        }
        .searchBar {
          max-width: 600px;
          margin: 0 auto 48px auto;
          display: flex;
          gap: 12px;
        }
        .searchInput {
          flex: 1;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          color: #e6eef8;
          padding: 14px 20px;
          border-radius: 12px;
          font-size: 16px;
          outline: none;
          transition: all 0.2s;
        }
        .searchInput:focus {
          border-color: #06b6d4;
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
        }
        .searchBtn {
          background: linear-gradient(135deg, #06b6d4, #0891b2);
          border: none;
          color: white;
          padding: 14px 32px;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .searchBtn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }
        .loadingText {
          text-align: center;
          color: #9aa4b2;
          font-size: 16px;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 24px;
          margin-bottom: 48px;
        }
        .movieCard {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s;
        }
        .movieCard:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(0,0,0,0.4);
          border-color: rgba(6, 182, 212, 0.3);
        }
        .poster {
          width: 100%;
          aspect-ratio: 2/3;
          object-fit: cover;
        }
        .cardContent {
          padding: 16px;
        }
        .movieTitle {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 8px 0;
          color: #e6eef8;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .meta {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          color: #9aa4b2;
          margin-bottom: 12px;
        }
        .rating {
          color: #fbbf24;
        }
        .addBtn {
          width: 100%;
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #06b6d4;
          padding: 8px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 600;
          transition: all 0.2s;
        }
        .addBtn:hover:not(:disabled) {
          background: rgba(6, 182, 212, 0.2);
          border-color: #06b6d4;
        }
        .addBtn.added {
          background: rgba(34, 197, 94, 0.1);
          border-color: rgba(34, 197, 94, 0.3);
          color: #22c55e;
          cursor: default;
        }
        .addBtn:disabled {
          opacity: 0.6;
        }
        .removeBtn {
          width: 100%;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          padding: 8px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 600;
          transition: all 0.2s;
          margin-top: 8px;
        }
        .removeBtn:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: #ef4444;
        }
        .watchlistSection {
          margin-top: 64px;
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .sectionTitle {
          font-size: 32px;
          font-weight: 700;
          margin: 0 0 24px 0;
          color: #e6eef8;
        }

        @media (max-width: 768px) {
          .container {
            padding: 32px 20px;
          }
          .title {
            font-size: 36px;
          }
          .grid {
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 16px;
          }
          .nav {
            padding: 12px 20px;
          }
        }
      `}</style>
    </main>
  );
}
