'use client';

import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import OrderModal from './OrderModal';

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, total, count } = useCartStore();
  const [showOrder, setShowOrder] = useState(false);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 h-full z-[60] w-full max-w-md bg-[var(--color-card2)] border-l border-[var(--color-border)] shadow-2xl flex flex-col transform transition-transform duration-500 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🧺</span>
            <h2 className="text-2xl font-semibold text-[var(--color-text)]" style={{ fontFamily: 'var(--font-playfair)' }}>
              Кошик
            </h2>
            {count() > 0 && (
              <span className="px-3 py-1 text-xs font-bold bg-[#e8951e] text-black rounded-2xl animate-pulse">
                {count()}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="text-amber-300 hover:text-white transition-colors p-2"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="text-7xl mb-4 animate-bounce">🪺</div>
              <p className="text-amber-200 text-lg">Кошик порожній</p>
              <p className="text-amber-300/60 text-sm mt-2">Додайте пасочки для Великодня ✨</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item._id}
                className="flex gap-4 bg-[var(--color-card)] p-4 rounded-3xl border border-[var(--color-border)] transition-all hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-2xl"
                />
                <div className="flex-1">
                  <p className="font-medium text-[var(--color-text)]" style={{ fontFamily: 'var(--font-playfair)' }}>
                    {item.name}
                  </p>
                  <p className="text-[#e8951e] text-xl font-bold">
                    {(item.price * item.quantity).toLocaleString('uk-UA')} ₴
                  </p>

                  {/* Quantity */}
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-xl bg-[var(--color-border)] hover:bg-amber-400 hover:text-black rounded-2xl transition-all active:scale-95"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-xl bg-[var(--color-border)] hover:bg-amber-400 hover:text-black rounded-2xl transition-all active:scale-95"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="self-start text-amber-300 hover:text-red-400 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[var(--color-border)] space-y-6">
            <div className="flex justify-between items-baseline">
              <span className="text-amber-200 text-sm tracking-widest">РАЗОМ</span>
              <span className="text-4xl font-bold text-[#e8951e]" style={{ fontFamily: 'var(--font-playfair)' }}>
                {total().toLocaleString('uk-UA')} ₴
              </span>
            </div>

            <button
              onClick={() => { closeCart(); setShowOrder(true); }}
              className="w-full py-5 bg-gradient-to-r from-[#e8951e] to-[#f0a020] text-black font-bold text-lg rounded-3xl tracking-widest uppercase transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/30"
            >
              Оформити замовлення →
            </button>
          </div>
        )}
      </aside>

      {showOrder && <OrderModal onClose={() => setShowOrder(false)} />}
    </>
  );
}