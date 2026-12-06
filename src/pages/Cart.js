import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/Cart.css';
import { useCart, money } from '../context/CartContext';

const FREE_SHIPPING_AT = 50;
const SHIPPING_FEE = 5;

function Cart() {
  const { lines, count, subtotal, setQuantity, removeItem, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [order, setOrder] = useState(null);

  const shipping = subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_AT) * 100);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // No server yet: the order is simulated and the cart is emptied
  const placeOrder = (e) => {
    e.preventDefault();
    setOrder({ ref: 'BH-' + Date.now().toString().slice(-6), name: form.name, email: form.email, total });
    clearCart();
  };

  if (order) {
    return (
      <div className="cart cart--center">
        <div className="cart-done">
          <div className="cart-done__icon">✓</div>
          <h1>Thank you, {order.name}!</h1>
          <p>
            Your order <strong>{order.ref}</strong> is confirmed. A summary of {money(order.total)} will be
            sent to {order.email}.
          </p>
          <Link to="/books" className="cart-btn">Continue shopping</Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="cart cart--center">
        <div className="cart-done">
          <div className="cart-done__icon cart-done__icon--soft">0</div>
          <h1>Your cart is empty</h1>
          <p>Looks like you have not picked a book yet. Your next favorite story is waiting.</p>
          <Link to="/books" className="cart-btn">Browse books</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <header className="cart-header">
        <h1>Your Cart</h1>
        <p>{count} {count === 1 ? 'item' : 'items'}</p>
      </header>

      <div className="cart-layout">
        <section className="cart-items" aria-label="Items in your cart">
          {lines.map(({ book, qty }) => (
            <div className="cart-line" key={book.id}>
              <img src={book.image} alt={`Cover of ${book.title}`} />
              <div className="cart-line__info">
                <h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3>
                <p>{book.author}</p>
                <div className="cart-qty">
                  <button aria-label={`Decrease quantity of ${book.title}`} onClick={() => setQuantity(book.id, qty - 1)} disabled={qty <= 1}>−</button>
                  <span>{qty}</span>
                  <button aria-label={`Increase quantity of ${book.title}`} onClick={() => setQuantity(book.id, qty + 1)}>+</button>
                </div>
              </div>
              <div className="cart-line__price">
                <strong>{money(book.price * qty)}</strong>
                <span>{money(book.price)} each</span>
                <button className="cart-remove" onClick={() => removeItem(book.id)}>Remove</button>
              </div>
            </div>
          ))}
          <button className="cart-clear" onClick={clearCart}>Clear cart</button>
        </section>

        <form className="cart-summary" onSubmit={placeOrder}>
          <h2>Order summary</h2>

          <div className="cart-ship">
            <p>
              {shipping === 0
                ? 'You have unlocked free shipping.'
                : `Add ${money(FREE_SHIPPING_AT - subtotal)} more for free shipping.`}
            </p>
            <div className="cart-ship__bar"><span style={{ width: `${progress}%` }} /></div>
          </div>

          <div className="cart-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="cart-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
          <div className="cart-row cart-row--total"><span>Total</span><span>{money(total)}</span></div>

          <h3>Delivery details</h3>
          <input name="name" placeholder="Full name" aria-label="Full name" required value={form.name} onChange={handleChange} />
          <input name="email" type="email" placeholder="Email address" aria-label="Email address" required value={form.email} onChange={handleChange} />
          <textarea name="address" rows="3" placeholder="Delivery address" aria-label="Delivery address" required value={form.address} onChange={handleChange} />

          <button type="submit" className="cart-btn cart-btn--full">Place order</button>
          <p className="cart-note">Pay on delivery. This is a demo store, so no real payment is taken.</p>
        </form>
      </div>
    </div>
  );
}

export default Cart;