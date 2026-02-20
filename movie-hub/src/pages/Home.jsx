import { useState, useEffect } from 'react'
import MovieCard from '../components/MovieCard'

const Home = () => {
  const [movies, setMovies] = useState([])
  const [searchTerm, setSearchTerm] = useState('batman')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterYear, setFilterYear] = useState('')

  const searchMovies = async (query) => {
    if (!query.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${import.meta.env.VITE_OMDB_API_KEY}`)
      const data = await res.json()
      if (data.Response === 'True') {
        setMovies(data.Search)
      } else {
        setMovies([])
        setError(data.Error || 'No movies found.')
      }
    } catch {
      setError('Failed to fetch movies. Check your connection.')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { searchMovies('batman') }, [])

  const addToFavorites = (movieId) => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]')
    if (!favs.includes(movieId)) {
      localStorage.setItem('favorites', JSON.stringify([...favs, movieId]))
    }
  }

  const isFavorite = (movieId) => {
    return JSON.parse(localStorage.getItem('favorites') || '[]').includes(movieId)
  }

  const filteredMovies = movies.filter((movie) => {
    const typeMatch = filterType === 'all' || movie.Type === filterType
    const yearMatch = filterYear === '' || movie.Year.includes(filterYear)
    return typeMatch && yearMatch
  })

  return (
    <div className="home-page">
      {/* ── HERO ── */}
      <div className="hero-section">
        <h1 className="hero-title">🎬 Movie Explorer</h1>
        <p className="hero-subtitle">
          Discover, search and save your all-time favourite movies & series.
        </p>

        {/* ── SEARCH ── */}
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search movies, series…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchMovies(searchTerm)}
          />
          <button
            className="search-btn"
            onClick={() => searchMovies(searchTerm)}
            disabled={loading}
          >
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>

        {/* ── FILTERS ── */}
        <div className="filters">
          <select
            className="filter-select"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">🎥 All Types</option>
            <option value="movie">🎬 Movies</option>
            <option value="series">📺 TV Series</option>
            <option value="episode">🎞️ Episodes</option>
          </select>

          <input
            type="text"
            className="filter-year"
            placeholder="📅 Filter by year…"
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
            maxLength={4}
          />
        </div>
      </div>

      {/* ── GRID ── */}
      <div className="movies-grid">
        {loading ? (
          <div className="loading">Fetching movies…</div>
        ) : error ? (
          <div className="no-movies">
            <p>😕 {error}</p>
          </div>
        ) : filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onFavorite={addToFavorites}
              isFavorite={isFavorite(movie.imdbID)}
            />
          ))
        ) : (
          <div className="no-movies">
            <p>🎞️ No results — try a different search or filter.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
