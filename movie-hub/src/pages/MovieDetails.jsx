import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const MovieDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    fetchMovie()
  }, [id])

  useEffect(() => {
    setAdded(isFavorite())
  }, [id])

  const fetchMovie = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${id}&plot=full`)
      const data = await res.json()
      if (data.Response === 'True') {
        setMovie(data)
      } else {
        setError(data.Error || 'Movie not found.')
      }
    } catch {
      setError('Failed to load movie details.')
    } finally {
      setLoading(false)
    }
  }

  const isFavorite = () =>
    JSON.parse(localStorage.getItem('favorites') || '[]').includes(id)

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]')
    if (favs.includes(id)) {
      localStorage.setItem('favorites', JSON.stringify(favs.filter((f) => f !== id)))
      setAdded(false)
    } else {
      localStorage.setItem('favorites', JSON.stringify([...favs, id]))
      setAdded(true)
    }
  }

  /* ── Loading ── */
  if (loading)
    return (
      <div className="movie-details-page">
        <div className="loading">Loading movie details…</div>
      </div>
    )

  /* ── Error ── */
  if (error)
    return (
      <div className="movie-details-page">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <div className="no-movies">😕 {error}</div>
      </div>
    )

  /* ── Detail View ── */
  return (
    <div className="movie-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="movie-details-container">
        {/* LEFT — Poster */}
        <div className="movie-poster-large">
          <img
            src={
              movie.Poster !== 'N/A'
                ? movie.Poster
                : 'https://via.placeholder.com/400x580/13132a/4f8ef7?text=No+Poster'
            }
            alt={movie.Title}
          />
          <button
            className={`favorite-btn-large ${added ? 'active' : ''}`}
            onClick={toggleFavorite}
          >
            {added ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
          </button>
        </div>

        {/* RIGHT — Info */}
        <div className="movie-info-large">
          <p className="movie-genre">{movie.Genre}</p>
          <h1 className="movie-title-large">{movie.Title}</h1>

          <div className="movie-meta">
            <span>📅 {movie.Year}</span>
            {movie.imdbRating !== 'N/A' && (
              <span className="movie-rating">⭐ {movie.imdbRating} / 10</span>
            )}
            {movie.Runtime !== 'N/A' && <span>⏱ {movie.Runtime}</span>}
            {movie.Rated !== 'N/A' && <span>🔞 {movie.Rated}</span>}
          </div>

          {movie.Plot !== 'N/A' && (
            <>
              <h3 className="detail-section-title">Plot</h3>
              <p className="movie-plot">{movie.Plot}</p>
            </>
          )}

          <div className="movie-additional">
            {movie.Director !== 'N/A' && (
              <p><strong>Director</strong>{movie.Director}</p>
            )}
            {movie.Writer !== 'N/A' && (
              <p><strong>Writer</strong>{movie.Writer}</p>
            )}
            {movie.Actors !== 'N/A' && (
              <p><strong>Cast</strong>{movie.Actors}</p>
            )}
            {movie.Language !== 'N/A' && (
              <p><strong>Language</strong>{movie.Language}</p>
            )}
            {movie.Country !== 'N/A' && (
              <p><strong>Country</strong>{movie.Country}</p>
            )}
            {movie.Awards !== 'N/A' && (
              <p><strong>Awards</strong>{movie.Awards}</p>
            )}
            {movie.BoxOffice !== 'N/A' && movie.BoxOffice && (
              <p><strong>Box Office</strong>{movie.BoxOffice}</p>
            )}
            {movie.Released !== 'N/A' && (
              <p><strong>Released</strong>{movie.Released}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails
