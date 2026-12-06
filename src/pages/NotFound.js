import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/NotFound.css';

function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound__box">
        <span className="notfound__code">404</span>
        <h1>This page is not on our shelf.</h1>
        <p>The address may be mistyped, or the page may have moved. Let us get you back to the books.</p>
        <div className="notfound__actions">
          <Link to="/" className="notfound__btn">Go home</Link>
          <Link to="/books" className="notfound__btn notfound__btn--ghost">Browse books</Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;