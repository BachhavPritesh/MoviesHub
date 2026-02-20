import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MovieCard from '../components/MovieCard'

const Favorites = () => {
  const [favIDs, setFavIDs] = useState([])
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const ids = JSON.parse(localStorage.getItem('favorites') || '[]')
    setFavIDs(ids)
    if (ids.length > 0) fetchMovies(ids)
  }, [])

  const fetchMovies = async (ids) => {
    setLoading(true)
    try {
      const results = await Promise.all(
        ids.map((id) =>
          fetch(`https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${id}`)
            .then((r) => r.json())
        )
      )
      setMovies(results.filter((m) => m.Response === 'True'))
    } catch {
      console.error('Failed to load favorites')
    } finally {
      setLoading(false)
    }
  }

  const removeFavorite = (movieId) => {
    const updated = favIDs.filter((id) => id !== movieId)
    localStorage.setItem('favorites', JSON.stringify(updated))
    setFavIDs(updated)
    setMovies((prev) => prev.filter((m) => m.imdbID !== movieId))
  }

  return (
    <div className="favorites-page">
      <h1 className="page-title">❤️ Your Favorites</h1>

      {favIDs.length === 0 ? (
        <div className="movies-grid">
          <div className="empty-favorites">
            <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</p>
            <h2 style={{ marginBottom: '1rem', fontWeight: 700 }}>No favorites yet</h2>
            <p style={{ color: 'var(--text-2)', marginBottom: '2rem' }}>
              Browse movies and hit the ❤️ button to save them here.
            </p>
            <button
              className="search-btn"
              style={{ margin: '0 auto', display: 'block' }}
              onClick={() => navigate('/')}
            >
              🎬 Browse Movies
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="favorites-count">
            {movies.length} saved movie{movies.length !== 1 ? 's' : ''}
          </p>
          <div className="movies-grid">
            {loading ? (
              <div className="loading">Loading your favorites…</div>
            ) : (
              movies.map((movie) => (
                <div key={movie.imdbID} className="movie-card-wrapper">
                  <MovieCard
                    movie={movie}
                    onFavorite={removeFavorite}
                    isFavorite={true}
                  />
                  <button
                    className="remove-favorite-btn"
                    onClick={() => removeFavorite(movie.imdbID)}
                  >
                    🗑 Remove
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Favorites
