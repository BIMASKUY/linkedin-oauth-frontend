import React, { useEffect, useState } from 'react';
import './App.css';

const CLIENT_ID = process.env.REACT_APP_LINKEDIN_CLIENT_ID;
const REDIRECT_URI = process.env.REACT_APP_REDIRECT_URI;
const SCOPE = 'openid profile email';

function App() {
  const [code, setCode] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if we're on the callback URL with a code parameter
    const urlParams = new URLSearchParams(window.location.search);
    const authCode = urlParams.get('code');
    const authError = urlParams.get('error');
    const errorDescription = urlParams.get('error_description');

    if (authCode) {
      setCode(authCode);
    } else if (authError) {
      setError(errorDescription || authError);
    }
  }, []);

  const handleLinkedInLogin = () => {
    const state = Math.random().toString(36).substring(7);
    const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&state=${state}&scope=${encodeURIComponent(SCOPE)}`;

    window.location.href = authUrl;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    alert('Code copied to clipboard!');
  };

  const reset = () => {
    window.history.replaceState({}, document.title, '/');
    setCode(null);
    setError(null);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>LinkedIn OAuth</h1>

        {!code && !error && (
          <div className="login-section">
            <p>Connect your LinkedIn account to get started</p>
            <button onClick={handleLinkedInLogin} className="linkedin-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              Connect LinkedIn Account
            </button>
          </div>
        )}

        {code && (
          <div className="success-section">
            <div className="success-icon">✓</div>
            <h2>Authorization Successful!</h2>
            <p>Here's your authorization code:</p>
            <div className="code-box">
              <code>{code}</code>
            </div>
            <div className="button-group">
              <button onClick={copyToClipboard} className="copy-btn">
                Copy Code
              </button>
              <button onClick={reset} className="reset-btn">
                Try Again
              </button>
            </div>
            <p className="note">Send this code to your backend to exchange it for an access token.</p>
          </div>
        )}

        {error && (
          <div className="error-section">
            <div className="error-icon">✗</div>
            <h2>Authorization Failed</h2>
            <p className="error-message">{error}</p>
            <button onClick={reset} className="reset-btn">
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

