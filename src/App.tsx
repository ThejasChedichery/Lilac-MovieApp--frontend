import { useState, useEffect } from 'react';
import Login from './Login';
import Register from './Register';
import MovieSearch from './MovieSearch';
import SavedMovies from './SavedMovies';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      setCurrentPage('search');
    }
  }, []);

  const handleLogin = (newToken: string) => {
    setToken(newToken);
    localStorage.setItem('token', newToken);
    setCurrentPage('search');
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
    setCurrentPage('login');
  };

  if (!token) {
    return (
      <div className="container mt-5">
        {currentPage === 'login' ? (
          <Login onLogin={handleLogin} onSwitchToRegister={() => setCurrentPage('register')} />
        ) : (
          <Register onSwitchToLogin={() => setCurrentPage('login')} />
        )}
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">Movie Search App</span>
          <div className="d-flex">
            <button className="btn btn-outline-light me-2" onClick={() => setCurrentPage('search')}>
              Search Movies
            </button>
            <button className="btn btn-outline-light me-2" onClick={() => setCurrentPage('saved')}>
              Saved Movies
            </button>
            <button className="btn btn-outline-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        {currentPage === 'search' ? (
          <MovieSearch token={token} />
        ) : (
          <SavedMovies token={token} />
        )}
      </div>
    </div>
  );
}

export default App;
