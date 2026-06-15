import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <span className="not-found-code">404</span>
          <h1 className="not-found-title">Page Not Found</h1>
          <div className="section-divider"></div>
          <p className="not-found-message">
            We are sorry, but the page you are looking for does not exist, has been removed, or is temporarily unavailable.
          </p>
          <Link to="/" className="btn btn-primary">
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
