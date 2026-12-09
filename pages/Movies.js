
import { useState } from 'react';

function Movies() {
  const [search, setSearch] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
const addToWatchlist = (movie) => {
  const savedMovies = JSON.parse(
    localStorage.getItem('streamlistMovies') || '[]'
  );

  const alreadyAdded = savedMovies.some(
    (item) => item.id === movie.id
  );

  if (alreadyAdded) {
    return;
  }

  const newMovie = {
    id: movie.id,
    title: movie.title,
    completed: false
  };

  localStorage.setItem(
    'streamlistMovies',
    JSON.stringify([...savedMovies, newMovie])
  );

};
  const searchMovies = async (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    setLoading(true);
    setError('');
    setMovies([]);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(search)}`,
        {
          headers: {
            Authorization: `Bearer ${process.env.REACT_APP_TMDB_TOKEN}`,
            accept: 'application/json'
          }
        }
      );

      if (!response.ok) {
        throw new Error('Unable to find movies. Please try again.');
      }

      const data = await response.json();
      setMovies(data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <h1>Search Movies</h1>
      <p>Search TMDB for movies and view their information.</p>

      <form onSubmit={searchMovies}>
        <input
          type="text"
          placeholder="Enter a movie title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Searching for movies...</p>}
      {error && <p>{error}</p>}

      <div className="movie-list">
        {movies.map((movie) => (
          <div className="movie-item" key={movie.id}>
            {movie.poster_path && (
              <img
                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                alt={movie.title}
                style={{ width: '100px' }}
              />
            )}

            <div>
              <h3>{movie.title}</h3>
              <p>Release Date: {movie.release_date || 'Unknown'}</p>
              <p>Rating: {movie.vote_average?.toFixed(1) || 'N/A'}/10</p>
              <p>{movie.overview || 'No description available.'}</p>
              <button onClick={() => addToWatchlist(movie)}>
                Add to Watchlist
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
