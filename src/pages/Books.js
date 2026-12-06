import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/Books.css';
import { books } from '../data/booksData';
import { useCart, money } from '../context/CartContext';

function Books() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('title');
  const [justAdded, setJustAdded] = useState(null);
  const { addToCart, quantityOf } = useCart();

  const term = search.trim().toLowerCase();
  const results = books
    .filter((b) => b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term))
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      return a.title.localeCompare(b.title);
    });

  const handleAdd = (id) => {
    addToCart(id);
    setJustAdded(id);
    setTimeout(() => setJustAdded(null), 1200); // brief "Added" feedback
  };

  return (
    <div className="shop">
      <header className="shop-hero">
        <div className="shop-hero__inner">
          <span className="shop-eyebrow">The collection</span>
          <h1>Our Book Collection</h1>
          <p>Find your next favorite story. Search by title or author, then add it to your cart.</p>
        </div>
      </header>

      <div className="shop-toolbar">
        <div className="shop-search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            placeholder="Search for a book or author..."
            aria-label="Search books"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <label className="shop-sort">
          <span>Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="title">Title: A to Z</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <main className="shop-main">
        <p className="shop-count" aria-live="polite">
          Showing {results.length} of {books.length} books
        </p>

        {results.length === 0 ? (
          <div className="shop-empty">
            <h2>No books found</h2>
            <p>We could not find anything for “{search}”. Try another title or author.</p>
            <button className="shop-btn" onClick={() => setSearch('')}>Clear search</button>
          </div>
        ) : (
          <div className="shop-grid">
            {results.map((book) => {
              const inCart = quantityOf(book.id);
              const added = justAdded === book.id;
              return (
                <article className="shop-card" key={book.id}>
                  <div className="shop-card__media">
                    <Link to={`/books/${book.id}`} aria-label={`View details for ${book.title}`}>
                      <img src={book.image} alt={`Cover of ${book.title}`} loading="lazy" />
                    </Link>
                    {inCart > 0 && <span className="shop-card__badge">{inCart} in cart</span>}
                  </div>
                  <div className="shop-card__body">
                    <h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3>
                    <p className="shop-card__author">{book.author}</p>
                    <div className="shop-card__foot">
                      <strong>{money(book.price)}</strong>
                      <button
                        className={`shop-btn ${added ? 'is-added' : ''}`}
                        onClick={() => handleAdd(book.id)}
                      >
                        {added ? 'Added ✓' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default Books;