import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/About.css';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import storeImg from '../assets/about.jpg';

const values = [
  { icon: 'star', title: 'Carefully chosen', text: 'We keep our collection focused, so every title earns its place on the shelf.' },
  { icon: 'shield', title: 'Honest and simple', text: 'Clear prices, clear shipping and no surprises at checkout.' },
  { icon: 'heart', title: 'Made for readers', text: 'We are readers first, and it shows in how we recommend and support.' },
];


const team = [
  { name: 'Roupina Allous', role: 'Design and front-end development', initials: 'RA' },
  { name: 'Rita Tchobanian', role: 'Catalogue and shopping cart', initials: 'RT' },
];

function About() {
  return (
    <div className="about">
      <PageHero
        eyebrow="About us"
        title="A bookstore built for people who love to read."
        text="Book Haven makes discovering and buying books simple, calm and enjoyable."
      />

      <section className="about-section about-story">
        <img src={storeImg} alt="Inside a bright bookstore full of shelves and plants" />
        <div>
          <span className="about-eyebrow">Our story</span>
          <h2>Less scrolling, more reading.</h2>
          <p>
            Book Haven is an online bookstore created for readers who would rather spend
            time with a good book than dig through endless lists. Our goal is to make
            finding and buying your next read quick and pleasant.
          </p>
          
          <Link to="/services" className="about-btn">See what we offer</Link>
        </div>
      </section>

      <section className="about-section">
        <div className="about-head">
          <span className="about-eyebrow">What we believe</span>
          <h2>Our values</h2>
        </div>
        <div className="about-values">
          {values.map((v) => (
            <div className="about-card" key={v.title}>
              <div className="about-icon"><Icon name={v.icon} /></div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <div className="about-head">
          <span className="about-eyebrow">The team</span>
          <h2>The people behind Book Haven</h2>
        </div>
        <div className="about-team">
          {team.map((m) => (
            <div className="about-member" key={m.name}>
              <div className="about-avatar">{m.initials}</div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to find your next book?</h2>
        <p>Browse the collection and add your favorites to the cart.</p>
        <Link to="/books" className="about-btn about-btn--gold">Browse books</Link>
      </section>
    </div>
  );
}

export default About;