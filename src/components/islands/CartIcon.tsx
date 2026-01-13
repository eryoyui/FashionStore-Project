import React from 'react';
import { useStore } from '@nanostores/react';
import { cartTotalItems } from '../../stores/cart';

export default function CartIcon() {
  const count = useStore(cartTotalItems);
  const openCart = () => {
    const ev = new CustomEvent('cart:toggle', { detail: { open: true } });
    window.dispatchEvent(ev);
  };
  return (
    <button onClick={openCart} aria-label="Abrir carrito" className="relative inline-flex items-center">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-brand-navy">
        <path d="M3 6h2l2 12h10l2-10H6" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-brand-navy text-white text-xs rounded-full px-2 py-0.5">
          {count}
        </span>
      )}
    </button>
  );
}
