import React from 'react';
import '../styles/SessionTokens.css';

const SessionTokens = () => {
  const token = localStorage.getItem('token');
  const refreshToken = localStorage.getItem('refreshToken');

  return (
    <div className="tokens-container">

      <div className="token-box">
        <h3>Token</h3>
        <textarea readOnly value={token || 'No hay token'} />
      </div>

      <div className="token-box">
        <h3>Refresh Token</h3>
        <textarea readOnly value={refreshToken || 'No hay refresh token'} />
      </div>
    </div>
  );
};

export default SessionTokens;
