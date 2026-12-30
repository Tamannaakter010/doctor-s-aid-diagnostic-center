'use client';
// src/context/Providers.jsx
import { CartProvider } from './CartContext';

export default function Providers({ children }) {
  return <CartProvider>{children}</CartProvider>;
}