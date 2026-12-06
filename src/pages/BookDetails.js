import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import '../styles/pages/BookDetails.css';
import { books } from '../data/booksData';
import { useCart, money } from '../context/CartContext';


function BookDetails() {
  const { id } = useParams();
  const book = books.find((b) => b.id === Number(id));
  const { addToCart, quantityOf } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  
  useEffect(() => {
    setQty(1);
    setAdded(false);
  }, [id]);

  if (!book) {
    return (
      <div className="details details--center">
        <div className="details-missing">
          <h1>Book not found</h1>
          <p>We could not find that title. It may have been removed.</p>
          <Link to="/books" className="details-btn">Back to books</Link>
        </div>
      </div>
    );
  }

 
  const index = books.indexOf(book);
  const related = [1, 2, 3, 4].map((n) => books[(index + n) % books.length]);

  const handleAdd = () => {
    addToCart(book.id, qty);
    setAdded(true);
  };

  return (
    <div className="details">
      <div className="details-wrap">
        <nav className="details-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/books">Books</Link>
          <span>/</span>
          <span aria-current="page">{book.title}</span>
        </nav>

        <div className="details-main">
          <div className="details-cover">
            <img src={book.image} alt={`Cover of ${book.title}`} />
          </div>

          <div className="details-info">
            {book.category && <span className="details-pill">{book.category}</span>}
            <h1>{book.title}</h1>
            <p className="details-author">by {book.author}</p>
            <p className="details-price">{money(book.price)}</p>

            <p className="details-desc">
              {book.description || 'A full description for this title is coming soon.'}
            </p>

            <div className="details-buy">
              <div className="details-qty">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1}>−</button>
                <span aria-live="polite">{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty(Math.min(99, qty + 1))}>+</button>
              </div>
              <button type="button" className="details-btn" onClick={handleAdd}>
                Add to cart · {money(book.price * qty)}
              </button>
            </div>

            {added && (
              <p className="details-added" role="status">
                Added to your cart. <Link to="/cart">View cart</Link>
              </p>
            )}
            {!added && quantityOf(book.id) > 0 && (
              <p className="details-added">{quantityOf(book.id)} already in your cart. <Link to="/cart">View cart</Link></p>
            )}

            <ul className="details-perks">
              <li>Fast delivery to your door</li>
              <li>Free shipping on orders of $50 or more</li>
              <li>Return unopened within 14 days</li>
              <li>Pay on delivery</li>
            </ul>
          </div>
        </div>

        <section className="details-related">
          <h2>You might also like</h2>
          <div className="details-grid">
            {related.map((b) => (
              <Link to={`/books/${b.id}`} className="details-mini" key={b.id}>
                <img src={b.image} alt={`Cover of ${b.title}`} />
                <h3>{b.title}</h3>
                <p>{b.author}</p>
                <span>{money(b.price)}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default BookDetails;