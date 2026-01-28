import { useState, useEffect, useMemo } from 'react';
import { fetchGames } from './services/sheetService';
import GameCard from './components/GameCard';
import './App.css';

const STATUS_OPTIONS = ['All', 'Stable', 'Merged', 'In Review', 'APWorld Only'];

function App() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    async function loadGames() {
      try {
        setLoading(true);
        const data = await fetchGames();
        setGames(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadGames();
  }, []);

  const filteredGames = useMemo(() => {
    return games.filter(game => {
      const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || game.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [games, searchQuery, statusFilter]);

  const statusCounts = useMemo(() => {
    const counts = { All: games.length };
    games.forEach(game => {
      counts[game.status] = (counts[game.status] || 0) + 1;
    });
    return counts;
  }, [games]);

  if (error) {
    return (
      <div className="app">
        <div className="error-container">
          <h1>⚠️ Error Loading Games</h1>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="title-section">
            <h1 className="title">
              <span className="title-icon">🏝️</span>
              Archipelago Explorer
            </h1>
            <p className="subtitle">
              Browse community-developed APWorlds and randomizers
            </p>
          </div>

          <div className="stats">
            <div className="stat">
              <span className="stat-value">{games.length}</span>
              <span className="stat-label">Total Games</span>
            </div>
            <div className="stat">
              <span className="stat-value">{statusCounts['Stable'] || 0}</span>
              <span className="stat-label">Stable</span>
            </div>
            <div className="stat">
              <span className="stat-value">{statusCounts['In Review'] || 0}</span>
              <span className="stat-label">In Review</span>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="filters">
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button
                className="clear-search"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="status-filters">
            {STATUS_OPTIONS.map(status => (
              <button
                key={status}
                className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
                {statusCounts[status] !== undefined && (
                  <span className="filter-count">{statusCounts[status]}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading games from Archipelago sheet...</p>
          </div>
        ) : (
          <>
            <div className="results-info">
              Showing {filteredGames.length} of {games.length} games
            </div>

            {filteredGames.length === 0 ? (
              <div className="no-results">
                <span className="no-results-icon">🔎</span>
                <h2>No games found</h2>
                <p>Try adjusting your search or filter</p>
              </div>
            ) : (
              <div className="games-grid">
                {filteredGames.map((game, index) => (
                  <GameCard key={`${game.name}-${index}`} game={game} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>
          Data from{' '}
          <a
            href="https://docs.google.com/spreadsheets/d/1iuzDTOAvdoNe8Ne8i461qGNucg5OuEoF-Ikqs8aUQZw"
            target="_blank"
            rel="noopener noreferrer"
          >
            Archipelago Games Sheet
          </a>
        </p>
        <p className="footer-note">
          Click on a game to view release info and download links
        </p>
      </footer>
    </div>
  );
}

export default App;
