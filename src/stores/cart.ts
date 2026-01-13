import { atom } from 'nanostores';

export type CartItem = {
  id: string;
  name: string;
  price: number; // cents
  image?: string;
  size?: string;
  quantity: number;
};

export type CartState = {
  items: CartItem[];
};

const initial: CartState = { items: [] };

function loadFromStorage(): CartState {
  if (typeof window === 'undefined') return initial;
  try {
    const raw = localStorage.getItem('fashionmarket:cart');
    if (!raw) return initial;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.items)) {
      return { items: parsed.items };
    }
  } catch {}
  return initial;
}

export const cart = atom<CartState>(loadFromStorage());

// Persist on change (client only)
if (typeof window !== 'undefined') {
  cart.subscribe((state) => {
    localStorage.setItem('fashionmarket:cart', JSON.stringify(state));
  });
}

export function addItem(item: Omit<CartItem, 'quantity'>, qty = 1) {
  const state = cart.get();
  const existing = state.items.find((i) => i.id === item.id && i.size === item.size);
  if (existing) {
    existing.quantity += qty;
  } else {
    state.items.push({ ...item, quantity: qty });
  }
  cart.set({ items: [...state.items] });
}

export function removeItem(id: string, size?: string) {
  const state = cart.get();
  cart.set({ items: state.items.filter((i) => i.id !== id || i.size !== size) });
}

export function setQuantity(id: string, quantity: number, size?: string) {
  const state = cart.get();
  const idx = state.items.findIndex((i) => i.id === id && i.size === size);
  if (idx >= 0) {
    state.items[idx].quantity = Math.max(1, quantity);
    cart.set({ items: [...state.items] });
  }
}

export function clearCart() {
  cart.set({ items: [] });
}

export function cartTotalCents() {
  return cart.get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

// Derived store: total items count
import { computed } from 'nanostores';
export const cartTotalItems = computed(cart, (state) => state.items.reduce((sum, i) => sum + i.quantity, 0));
