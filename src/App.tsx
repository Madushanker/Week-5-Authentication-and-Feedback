import { useEffect, useState } from 'react';
import LoginForm from './components/LoginForm';
import FeedbackForm from './components/FeedbackForm';
import './App.css';

export default function App() {
  const [token, setToken] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem('my_real_token');
    if (savedToken) {
      setToken(savedToken);
      setIsLoggedIn(true);
    }
  }, []);

  const handleLoginSuccess = (newToken: string) => {
    setToken(newToken);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('my_real_token');
    setToken('');
    setIsLoggedIn(false);
  };

  return (
    <div className="page">
      {isLoggedIn ? (
        <div>
          <div className="top-bar">
            <span className="logged-text">✓ Logged In</span>

            <div className="token-box">
              Your token:
              <br />
              {token}
            </div>

            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>

          <FeedbackForm />
        </div>
      ) : (
        <LoginForm onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}