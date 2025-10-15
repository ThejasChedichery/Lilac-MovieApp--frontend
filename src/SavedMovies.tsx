import { useState, useEffect } from 'react';

interface SavedMovie {
  _id: string;
  title: string;
  year: string;
  poster: string;
  imdbID: string;
}

interface SavedMoviesProps {
  token: string;
}

function SavedMovies({ token }: SavedMoviesProps) {
  const [movies, setMovies] = useState<SavedMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchSavedMovies();
  }, []);

  const fetchSavedMovies = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:3000/api/movies/list', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setMovies(data.movies || []);
      } else {
        setError(data.message || 'Failed to fetch movies');
      }
    } catch (err) {
      setError('Cannot connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (movieId: string, movieTitle: string) => {
    setError('');
    setSuccessMessage('');

    try {
      const response = await fetch(`http://localhost:3000/api/movies/delete/${movieId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage(`"${movieTitle}" deleted successfully!`);
        setMovies(movies.filter(movie => movie._id !== movieId));
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setError(data.message || 'Failed to delete movie');
      }
    } catch (err) {
      setError('Cannot connect to server');
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4">Saved Movies</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}

      {movies.length === 0 ? (
        <div className="text-center text-muted mt-5">
          <p>No saved movies yet. Search and save some movies!</p>
        </div>
      ) : (
        <div className="row">
          {movies.map((movie) => (
            <div key={movie._id} className="col-md-3 mb-4">
              <div className="card h-100">
                <img
                  src={movie.poster !== 'N/A' ? movie.poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                  className="card-img-top"
                  alt={movie.title}
                  style={{ height: '400px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title">{movie.title}</h5>
                  <p className="card-text">Year: {movie.year}</p>
                  <button
                    className="btn btn-danger w-100"
                    onClick={() => handleDelete(movie._id, movie.title)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedMovies;
