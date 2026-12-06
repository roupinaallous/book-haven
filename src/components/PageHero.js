import React from 'react';
import '../styles/components/PageHero.css';

function PageHero({ eyebrow, title, text }) {
  return (
    <header className="page-hero">
      <div className="page-hero__inner">
        <span className="page-hero__eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </header>
  );
}

export default PageHero;