import React, { useState } from 'react';
import '../styles/pages/Contact.css';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';

const initial = { name: '', email: '', subject: 'General question', message: '' };

const info = [
  { icon: 'mail', label: 'Email', value: 'bookhaven@gmail.com' },
  { icon: 'phone', label: 'Phone', value: '+961 81 758 870' },
  { icon: 'pin', label: 'Address', value: 'Beirut, Lebanon' },
  { icon: 'clock', label: 'Opening hours', value: 'Mon to Sat, 9:00 to 18:00' },
];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (values.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.';
  return errors;
}

function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined }); 
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  };

  const sendAnother = () => {
    setValues(initial);
    setErrors({});
    setSent(false);
  };

  return (
    <div className="contact">
      <PageHero
        eyebrow="Contact us"
        title="We would love to hear from you."
        text="Questions about an order or a book? Send us a message and we will reply within two working days."
      />

      <section className="contact-layout">
        <aside className="contact-info">
          {info.map((item) => (
            <div className="contact-info__item" key={item.label}>
              <div className="contact-info__icon"><Icon name={item.icon} size={22} /></div>
              <div>
                <h3>{item.label}</h3>
                <p>{item.value}</p>
              </div>
            </div>
          ))}
        </aside>

        <div className="contact-card">
          {sent ? (
            <div className="contact-success" role="status">
              <div className="contact-success__icon">✓</div>
              <h2>Message sent</h2>
              <p>Thank you, {values.name}. We will get back to you at {values.email} soon.</p>
              <button type="button" className="contact-btn" onClick={sendAnother}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h2>Send us a message</h2>

              <div className="contact-row">
                <div className="contact-field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" name="name" value={values.name} onChange={handleChange}
                    aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
                  {errors.name && <span className="contact-error" id="name-error">{errors.name}</span>}
                </div>
                <div className="contact-field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" value={values.email} onChange={handleChange}
                    aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
                  {errors.email && <span className="contact-error" id="email-error">{errors.email}</span>}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="subject">Subject</label>
                <select id="subject" name="subject" value={values.subject} onChange={handleChange}>
                  <option>General question</option>
                  <option>Order support</option>
                  <option>Book recommendation</option>
                  <option>Feedback</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="6" maxLength="500" value={values.message} onChange={handleChange}
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
                <div className="contact-meta">
                  {errors.message ? <span className="contact-error" id="message-error">{errors.message}</span> : <span />}
                  <span className="contact-count">{values.message.length}/500</span>
                </div>
              </div>

              <button type="submit" className="contact-btn">Send message</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default Contact;