'use client';
import { createContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getCurrentUser } from '@/actions/auth';

export const CartContext = createContext({ items: [], addItem() {}, removeItem() {}, clear() {}, total: 0 });

const keyFor = (owner) => `cart:${owner}`;

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};

const unique = (list) => [...new Map(list.map((i) => [i._id, i])).values()];

export function CartProvider({ children }) {
  const pathname = usePathname();
  const [owner, setOwner] = useState(null);
  const [cart, setCart] = useState({ owner: null, items: [] });

  // page bodlale check kore ke login ache
  useEffect(() => {
    let active = true;
    getCurrentUser()
      .then((user) => {
        if (active) setOwner(user?.id || 'guest');
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  // user bodlale tar nijer cart load hoy
  useEffect(() => {
    if (!owner) return;
    localStorage.removeItem('cart'); // purono common cart

    let saved = read(keyFor(owner));
    if (owner !== 'guest') {
      // login-er age add kora item user-er cart-e jabe
      saved = unique([...saved, ...read(keyFor('guest'))]);
      localStorage.setItem(keyFor(owner), JSON.stringify(saved));
      localStorage.removeItem(keyFor('guest'));
    }

    setCart((prev) => ({
      owner,
      items: unique([...saved, ...(prev.owner ? [] : prev.items)]),
    }));
  }, [owner]);

  useEffect(() => {
    if (cart.owner) localStorage.setItem(keyFor(cart.owner), JSON.stringify(cart.items));
  }, [cart]);

  const update = (fn) => setCart((prev) => ({ ...prev, items: fn(prev.items) }));
  const addItem = (item) => update((p) => (p.find((i) => i._id === item._id) ? p : [...p, item]));
  const removeItem = (id) => update((p) => p.filter((i) => i._id !== id));
  const clear = () => update(() => []);

  const { items } = cart;
  const total = items.reduce((s, i) => s + (i.discountPrice ?? i.price), 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}