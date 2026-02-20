import { useNavigate } from 'react-router-dom'

const MovieCard = ({ movie, onFavorite, isFavorite }) => {
  const navigate = useNavigate()

  const handleFavorite = (e) => {
    e.stopPropagation()
    onFavorite(movie.imdbID)
  }

  const handleDetails = () => {
    navigate(`/movie/${movie.imdbID}`)
  }

  return (
    <div className="movie-card" onClick={handleDetails}>
      <div className="movie-poster">
        <img
          src={
            movie.Poster !== 'N/A'
              ? movie.Poster
              : 'https://via.placeholder.com/300x450/13132a/4f8ef7?text=No+Poster'
          }
          alt={movie.Title}
          loading="lazy"
        />
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavorite}
          title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
      </div>
    </div>
  )
}

export default MovieCard
