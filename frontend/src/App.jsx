import { useState } from 'react';
import axios from 'axios';
import DataTiles from './components/DataTiles';
import './App.css';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [scrapedData, setScrapedData] = useState(null);

  const handleScrape = async (e) => {
    e.preventDefault();

    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    setLoading(true);
    setError('');
    setScrapedData(null);

    try {
      const response = await axios.post(`${API_URL}/scrape`, { url });

      if (response.data.success) {
        setScrapedData(response.data.data);
        setError('');
      } else {
        setError(response.data.error || 'Failed to scrape the website');
      }
    } catch (err) {
      console.error('Scraping error:', err);
      setError(
        err.response?.data?.error ||
        err.message ||
        'An error occurred while scraping the website'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setUrl('');
    setScrapedData(null);
    setError('');
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <h1 className="logo">
              <span className="gradient-text">Universal</span> Web Scraper
            </h1>
            <p className="tagline">Extract data from any website instantly</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        <div className="container">
          {/* Search Form */}
          <div className="search-section">
            <form onSubmit={handleScrape} className="search-form glass">
              <div className="input-wrapper">
                <svg
                  className="input-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter website URL (e.g., https://example.com)"
                  className="url-input"
                  disabled={loading}
                />
                {url && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="clear-btn"
                    disabled={loading}
                  >
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="scrape-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Scraping...
                  </>
                ) : (
                  <>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Scrape Website
                  </>
                )}
              </button>
            </form>

            {/* Error Message */}
            {error && (
              <div className="error-message glass">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Results */}
          {scrapedData && <DataTiles data={scrapedData} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>Built with Python Flask + React | Universal Web Scraper</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
