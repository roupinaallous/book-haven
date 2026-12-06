import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/Services.css';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';

const services = [
  { icon: 'book', title: 'Wide Book Collection', text: 'Explore novels, self-growth titles and stories for every age, all in one place.' },
  { icon: 'cart', title: 'Easy Shopping', text: 'Search by title or author, add books to your cart and check out in a minute.' },
  { icon: 'truck', title: 'Fast Delivery', text: 'Receive your books at your doorstep, carefully packed and on time.' },
  { icon: 'gift', title: 'Gift Packaging', text: 'Send a book to someone you love, wrapped and ready to give.' },
  { icon: 'support', title: 'Friendly Support', text: 'Questions about an order or a title? Our team is happy to help.' },
  { icon: 'returns', title: 'Easy Returns', text: 'Changed your mind? Return your book unopened within 14 days.' },
];

const steps = [
  { title: 'Browse', text: 'Look through the collection or search for a title or author.' },
  { title: 'Add to cart', text: 'Pick the books you like and adjust quantities in your cart.' },
  { title: 'Check out', text: 'Enter your delivery details and place your order.' },
  { title: 'Enjoy', text: 'Your books arrive at your door. Time to start reading.' },
];

const faqs = [
  { q: 'How much does shipping cost?', a: 'Shipping is a flat $5. Orders of $50 or more ship for free.' },
  { q: 'How do I pay?', a: 'You pay on delivery. Online card payment is planned for a later version.' },
  { q: 'Can I return a book?', a: 'Yes. You can return a book unopened within 14 days of delivery.' },
  { q: 'Will my cart be saved?', a: 'Yes. Your cart is stored in your browser, so it is still there when you come back.' },
];

function Services() {
  return (
    <div className="services">
      <PageHero
        eyebrow="Our services"
        title="Everything you need for a better reading life."
        text="From finding the right book to getting it delivered, we keep every step simple."
      />

      <section className="svc-section">
        <div className="svc-grid">
          {services.map((s) => (
            <div className="svc-card" key={s.title}>
              <div className="svc-icon"><Icon name={s.icon} /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="svc-section">
        <div className="svc-head">
          <span className="svc-eyebrow">How it works</span>
          <h2>From search to doorstep in four steps</h2>
        </div>
        <ol className="svc-steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="svc-section svc-faq">
        <div className="svc-head">
          <span className="svc-eyebrow">FAQ</span>
          <h2>Questions we often hear</h2>
        </div>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section className="svc-cta">
        <h2>Start exploring our collection</h2>
        <p>Find a book you will love today.</p>
        <Link to="/books" className="svc-btn">Browse books</Link>
      </section>
    </div>
  );
}

export default Services;