import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/Home.css';
import { books } from '../data/booksData';
import room from '../assets/Room.jpeg';
import reading from '../assets/reading.jpeg';

// Books shown in "Featured" (picked by id from the shared catalogue)
const featured = [1, 2, 6, 11].map((id) => books.find((b) => b.id === id));

const perks = [
  {
    title: 'Wide Book Collection',
    text: 'Novels, self-growth and stories for every age, all in one place.',
    icon: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </>
    ),
  },
  {
    title: 'Easy Shopping',
    text: 'Search by title or author and add to your cart in one click.',
    icon: (
      <>
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
      </>
    ),
  },
  {
    title: 'Fast Delivery',
    text: 'Your books arrive at your doorstep, carefully packed.',
    icon: (
      <>
        <path d="M1 3h15v13H1z" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </>
    ),
  },
];

function Home() {
  return (
    <div className="home">
      {/* 1. Hero */}
      <section className="home-hero">
        <div className="home-hero__content">
          <span className="home-eyebrow">Your online bookstore</span>
          <h1>Find the story you have been looking for.</h1>
          <p>
            From gripping novels to books that help you grow, Book Haven brings
            your next favorite read to your door.
          </p>
          <div className="home-hero__actions">
            <Link to="/books" className="home-btn home-btn--gold">Explore Books</Link>
            <Link to="/services" className="home-btn home-btn--ghost">Our Services</Link>
          </div>
        </div>
      </section>

      {/* 2. Perks overlapping the hero */}
      <section className="home-perks">
        {perks.map((perk) => (
          <div className="home-perk" key={perk.title}>
            <div className="home-perk__icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {perk.icon}
              </svg>
            </div>
            <h3>{perk.title}</h3>
            <p>{perk.text}</p>
          </div>
        ))}
      </section>

      {/* 3. Featured books */}
      <section className="home-section">
        <div className="home-section__head">
          <div>
            <span className="home-eyebrow home-eyebrow--dark">Featured</span>
            <h2>Readers are loving these</h2>
          </div>
          <Link to="/books" className="home-link">View all books &rarr;</Link>
        </div>

        <div className="home-featured">
          {featured.map((book) => (
            <Link to={`/books/${book.id}`} className="home-book" key={book.id}>
              <img src={book.image} alt={`Cover of ${book.title}`} />
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <span>${book.price}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Story + image collage */}
      <section className="home-section home-split">
        <div className="home-collage">
          <img className="home-collage__main" src={room} alt="A cozy reading corner with shelves" />
          <img className="home-collage__small" src={reading} alt="An open book with glasses and a bookmark" />
        </div>

        <div className="home-split__text">
          <span className="home-eyebrow home-eyebrow--dark">Our story</span>
          <h2>A world of reading, one page at a time.</h2>
          <p>
            Book Haven was built for people who love getting lost in a good
            book. We keep our collection focused, so finding something you
            will enjoy never feels like work.
          </p>
          <ul>
            <li>Titles for every mood and every age</li>
            <li>Simple search and a cart that remembers your picks</li>
            <li>Friendly support whenever you need it</li>
          </ul>
          <Link to="/about" className="home-btn home-btn--dark">Learn more about us</Link>
        </div>
      </section>

      {/* 5. Call to action banner */}
      <section className="home-banner">
        <h2>Your next favorite book is waiting.</h2>
        <p>Browse the full collection and start reading today.</p>
        <Link to="/books" className="home-btn home-btn--gold">Browse the Collection</Link>
      </section>
    </div>
  );
}

export default Home;