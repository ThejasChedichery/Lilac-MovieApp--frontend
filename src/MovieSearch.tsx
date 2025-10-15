import { useState } from 'react';

interface Movie {
  title: string;
  year: string;
  poster: string;
  imdbID: string;
}

interface MovieSearchProps {
  token: string;
}

function MovieSearch({ token }: MovieSearchProps) {
  const [searchTitle, setSearchTitle] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const response = await fetch(`http://localhost:3000/api/movies/search?title=${searchTitle}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setMovies(data.movies || []);
        if (!data.movies || data.movies.length === 0) {
          setError('No movies found');
        }
      } else {
        setError(data.message || 'Search failed');
      }
    } catch (err) {
      setError('Cannot connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveMovie = async (movie: Movie) => {
    setSuccessMessage('');
    setError('');

    try {
      console.log(movie);
      
      const response = await fetch('http://localhost:3000/api/movies/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: movie.title,
          year: movie.year,
          poster: movie.poster,
          imdbID: movie.imdbID,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`"${movie.title}" saved successfully!`);
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setError(data.message || 'Failed to save movie');
      }
    } catch (err) {
      setError('Cannot connect to server');
    }
  };

  return (
    <div>
      <h2 className="mb-4">Search Movies</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}

      <form onSubmit={handleSearch} className="mb-4">
        <div className="row">
          <div className="col-md-8">
            <input
              type="text"
              className="form-control"
              placeholder="Enter movie title..."
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
              required
            />
          </div>
          <div className="col-md-4">
            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>
      </form>

      <div className="row">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="col-md-3 mb-4">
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
                  className="btn btn-success w-100"
                  onClick={() => handleSaveMovie(movie)}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {movies.length === 0 && !loading && !error && (
        <div className="text-center text-muted mt-5">
          <p>Search for movies to see results</p>
        </div>
      )}
    </div>
  );
}

export default MovieSearch;
