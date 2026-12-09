
import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaSave } from 'react-icons/fa';

function Streamlist() {
  const [movie, setMovie] = useState('');
  const [movies, setMovies] = useState(() => {
  const savedMovies = localStorage.getItem('streamlistMovies');
  return savedMovies ? JSON.parse(savedMovies) : [];
});
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
  localStorage.setItem('streamlistMovies', JSON.stringify(movies));
}, [movies]);

  // Add a movie or show
  const handleSubmit = (e) => {
    e.preventDefault();

    if (movie.trim() === '') return;

    const newMovie = {
      id: Date.now(),
      title: movie,
      completed: false
    };

    setMovies([...movies, newMovie]);
    setMovie('');
  };

  // Delete a movie or show
  const deleteMovie = (id) => {
    setMovies(movies.filter((item) => item.id !== id));
  };

  // Mark a movie or show as watched
  const completeMovie = (id) => {
    setMovies(
      movies.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  // Start editing a movie or show
  const startEdit = (item) => {
    setEditId(item.id);
    setEditText(item.title);
  };

  // Save edited movie or show
  const saveEdit = (id) => {
    if (editText.trim() === '') return;

    setMovies(
      movies.map((item) =>
        item.id === id
          ? { ...item, title: editText }
          : item
      )
    );

    setEditId(null);
    setEditText('');
  };

  return (
    <div className="home-container">
      <h1>Welcome to StreamList!</h1>
      <p>Keep track of the movies and shows you want to watch.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a movie or show..."
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
        />

        <button type="submit">
          <FaPlus /> Add to List
        </button>
      </form>

      <div className="movie-list">
        <h2>My Watchlist</h2>

        {movies.length === 0 && (
          <p>Your watchlist is empty. Add your first movie!</p>
        )}

        {movies.map((item) => (
          <div className="movie-item" key={item.id}>
            {editId === item.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />

                <button onClick={() => saveEdit(item.id)}>
                  <FaSave /> Save
                </button>
              </>
            ) : (
              <>
                <span className={item.completed ? 'completed' : ''}>
                  {item.title}
                </span>

                <div className="movie-actions">
                  <button onClick={() => completeMovie(item.id)}>
                    <FaCheck />
                  </button>

                  <button onClick={() => startEdit(item)}>
                    <FaEdit />
                  </button>

                  <button onClick={() => deleteMovie(item.id)}>
                    <FaTrash />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Streamlist;
