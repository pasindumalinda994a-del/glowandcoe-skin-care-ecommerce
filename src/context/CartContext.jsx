import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { computeDisplayPrice, parsePriceToNumber } from '../utils/price';

const CartContext = createContext(null);

const STORAGE_KEY = 'valcena_cart_v1';

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);

  const parsePriceNumber = parsePriceToNumber;

  const addItem = useCallback((product, options = {}) => {
    const { size = null, quantity = 1, price = product.price } = options;
    setItems((prev) => {
      const id = String(product.id);
      const key = `${id}:${size ?? 'default'}`;
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + quantity } : i));
      }
      const { finalNumber } = computeDisplayPrice(price, product.discount);
      return [
        ...prev,
        {
          key,
          id,
          title: product.title,
          price,
          unitPrice: finalNumber,
          size,
          quantity,
          image: product.image || product.images?.[0] || product.hoverImage || null,
          discount: product.discount || null,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const updateQty = useCallback((key, quantity) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: Math.max(1, quantity) } : i)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + (i.unitPrice || 0) * i.quantity, 0), [items]);

  const value = useMemo(
    () => ({ items, addItem, removeItem, updateQty, clear, subtotal, isOpen, open, close, toggle }),
    [items, addItem, removeItem, updateQty, clear, subtotal, isOpen, open, close, toggle]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

export default CartContext;


