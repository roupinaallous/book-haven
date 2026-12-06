import React, { createContext, useContext, useEffect, useState } from 'react';
import { books } from '../data/booksData';

export const money = (n) => `$${n.toFixed(2)}`;

const STORAGE_KEY = 'bookhaven-cart';
const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

// One shared cart for the whole site. It stores only { id, qty } and is saved in the browser.
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      
    }
  }, [items]);

  const addToCart = (id, qty = 1) =>
    setItems((prev) =>
      prev.some((i) => i.id === id)
        ? prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
        : [...prev, { id, qty }]
    );

  const setQuantity = (id, qty) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.min(99, Math.max(1, qty)) } : i)));

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setItems([]);
  const quantityOf = (id) => (items.find((i) => i.id === id) || { qty: 0 }).qty;

 
  const lines = items
    .map((i) => ({ ...i, book: books.find((b) => b.id === i.id) }))
    .filter((l) => l.book);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.qty * l.book.price, 0);

  return (
    <CartContext.Provider
      value={{ lines, count, subtotal, addToCart, setQuantity, removeItem, clearCart, quantityOf }}
    >
      {children}
    </CartContext.Provider>
  );
}