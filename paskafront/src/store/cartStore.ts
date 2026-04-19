// store/cartStore.ts
import { create } from 'zustand';
import type { CartItem, Paska } from '@/app/types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addToCart: (paska: Paska) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  total: () => number;
  count: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,

  addToCart: (paska) => {
    set((state) => {
      const existing = state.items.find((i) => i._id === paska._id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i._id === paska._id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...paska, quantity: 1 }] };
    });
  },

  removeFromCart: (id) =>
    set((state) => ({ items: state.items.filter((i) => i._id !== id) })),

  updateQuantity: (id, qty) => {
    if (qty < 1) {
      get().removeFromCart(id);
      return;
    }
    set((state) => ({
      items: state.items.map((i) => (i._id === id ? { ...i, quantity: qty } : i)),
    }));
  },

  clearCart: () => set({ items: [], isOpen: false }),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
  count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));