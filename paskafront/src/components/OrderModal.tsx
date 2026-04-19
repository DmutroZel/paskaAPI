'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import axios from 'axios';

declare const process: { env: { NEXT_PUBLIC_API_URL?: string } };

interface Props {
  onClose: () => void;
}

type Step = 'form' | 'sending' | 'success' | 'error';

export default function OrderModal({ onClose }: Props) {
  const { items, total, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>('form');
  const [errorMsg, setErrorMsg] = useState('');

  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    address: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.customerName.trim() || !form.phone.trim() || !form.address.trim()) return;

    setStep('sending');

    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/orders`, {
        ...form,
        items: items.map((i) => ({ paskaId: i._id, quantity: i.quantity })),
        total: total(),
      });

      setStep('success');
      clearCart();
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.message || 'Щось пішло не так 😕');
      setStep('error');
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-lg p-4">
      <div className="w-full max-w-lg bg-[var(--color-card2)] border border-[var(--color-border)] rounded-3xl shadow-2xl overflow-hidden">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-3xl text-amber-300 hover:text-white z-10"
        >
          ✕
        </button>

        {step === 'form' && (
          <div className="p-8">
            <h2 className="text-3xl font-bold mb-2 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>
              Оформлення
            </h2>
            <p className="text-center text-amber-200 mb-8">Заповніть дані для доставки</p>

            {/* Summary */}
            <div className="bg-[var(--color-card)] rounded-3xl p-6 mb-8 space-y-3">
              {items.map((item) => (
                <div key={item._id} className="flex justify-between text-sm">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-semibold text-[#e8951e]">
                    {(item.price * item.quantity).toLocaleString('uk-UA')} ₴
                  </span>
                </div>
              ))}
              <div className="border-t border-[var(--color-border)] pt-4 flex justify-between text-xl font-bold">
                <span>Разом</span>
                <span className="text-[#e8951e]">{total().toLocaleString('uk-UA')} ₴</span>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-6">
              {[
                { name: 'customerName', label: "Ваше ім'я", placeholder: 'Іван Іванов' },
                { name: 'phone', label: 'Телефон', placeholder: '+380 XX XXX XX XX' },
                { name: 'address', label: 'Адреса доставки', placeholder: 'м. Львів, вул. ...' },
              ].map(({ name, label, placeholder }) => (
                <div key={name}>
                  <label className="block text-xs uppercase tracking-widest text-amber-300 mb-2">{label}</label>
                  <input
                    type="text"
                    name={name}
                    value={form[name as keyof typeof form]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className="w-full bg-[var(--color-card)] border border-[var(--color-border)] focus:border-[#e8951e] rounded-2xl px-5 py-4 outline-none transition-all"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              className="mt-10 w-full py-6 bg-gradient-to-r from-[#e8951e] to-[#f0a020] text-black font-bold text-xl rounded-3xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-amber-500/40"
            >
              Підтвердити замовлення
            </button>
          </div>
        )}

        {step === 'sending' && (
          <div className="p-16 flex flex-col items-center justify-center gap-6">
            <div className="w-16 h-16 border-4 border-amber-300 border-t-transparent animate-spin rounded-full" />
            <p className="text-amber-200 text-xl animate-pulse">Відправляємо ваше замовлення...</p>
          </div>
        )}

        {step === 'success' && (
          <div className="p-12 text-center">
            <div className="mx-auto w-24 h-24 bg-green-400/10 text-6xl flex items-center justify-center rounded-3xl mb-6 animate-bounce">🌸</div>
            <h3 className="text-3xl font-bold mb-3">Замовлення прийнято!</h3>
            <p className="text-amber-200">Ми зв’яжемося з вами найближчим часом для підтвердження.</p>
            <button
              onClick={onClose}
              className="mt-10 px-10 py-4 bg-[#e8951e] text-black rounded-3xl font-semibold"
            >
              Дякую! Закрити
            </button>
          </div>
        )}

        {step === 'error' && (
          <div className="p-12 text-center">
            <div className="mx-auto w-24 h-24 bg-red-400/10 text-6xl flex items-center justify-center rounded-3xl mb-6">⚠️</div>
            <h3 className="text-3xl font-bold mb-3 text-red-300">Щось пішло не так</h3>
            <p className="text-amber-200">{errorMsg}</p>
            <button
              onClick={() => setStep('form')}
              className="mt-8 px-8 py-4 border border-amber-300 text-amber-300 rounded-3xl hover:bg-amber-300 hover:text-black transition-all"
            >
              Спробувати ще раз
            </button>
          </div>
        )}
      </div>
    </div>
  );
}