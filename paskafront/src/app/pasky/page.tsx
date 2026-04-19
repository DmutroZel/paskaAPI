'use client';

import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import type { Paska } from '@/app/types';
import { useCartStore } from '@/store/cartStore';
import { useSound } from '@/hooks/useSound';

export default function PaskyPage() {
  const [pasky, setPasky] = useState<Paska[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const { addToCart, openCart, count } = useCartStore();

  const playAddToCart = useSound('/sounds/add-to-cart.mp3', 0.7);

  const backgroundMusicRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    axios.get<Paska[]>('https://easter-cake.onrender.com/api/pasky')
      .then((res) => {
        setPasky(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    backgroundMusicRef.current = new Audio('/sounds/background-music.mp3');
    backgroundMusicRef.current.loop = true;
    backgroundMusicRef.current.volume = 0.7; 

    return () => {
      if (backgroundMusicRef.current) {
        backgroundMusicRef.current.pause();
      }
    };
  }, []);

  const toggleBackgroundMusic = () => {
    if (!backgroundMusicRef.current) return;

    if (isMusicPlaying) {
      backgroundMusicRef.current.pause();
    } else {
      backgroundMusicRef.current.play().catch(() => {});
    }
    setIsMusicPlaying(!isMusicPlaying);
  };

  const handleAddToCart = (paska: Paska) => {
    addToCart(paska);
    playAddToCart();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent animate-spin rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg py-12 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-400 text-xs tracking-[0.35em] uppercase mb-3">
            Великдень · 2026
          </p>
          <h1 
            className="text-5xl md:text-6xl font-light leading-tight text-white"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Великодні паски
          </h1>
          <div className="mt-5 mx-auto w-12 h-px bg-linear-to-rfrom-transparent via-amber-400 to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {pasky.map((paska, i) => (
            <div
              key={paska._id}
              className="card-hover group bg-card rounded-3xl overflow-hidden border border-border hover:border-amber-400/60 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={paska.image}
                  alt={paska.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-black/70 text-amber-300 text-xs px-3 py-1 rounded-full backdrop-blur-md">
                  0{i + 1}
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-amber-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 
                  className="text-xl font-semibold mb-3 text-white line-clamp-2"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  {paska.name}
                </h3>
                <p className="text-amber-200/70 text-sm leading-relaxed line-clamp-3 mb-6">
                  {paska.description}
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-bold text-gold tracking-tight">
                      {paska.price}
                    </span>
                    <span className="text-amber-200 text-sm ml-1">₴</span>
                  </div>

                  <button
                    onClick={() => handleAddToCart(paska)}
                    className="px-7 py-3 bg-gold hover:bg-amber-400 text-black font-medium rounded-2xl transition-all active:scale-95"
                  >
                    В кошик
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={openCart}
        className="fixed bottom-8 right-8 flex items-center gap-3 bg-gold hover:bg-amber-400 text-black px-6 py-4 rounded-3xl shadow-2xl shadow-amber-500/30 transition-all active:scale-95 group z-50"
      >
        <span className="text-2xl">🧺</span>
        <span className="font-bold text-lg">Кошик</span>
        {count() > 0 && (
          <span className="bg-black text-amber-400 text-sm font-bold w-7 h-7 flex items-center justify-center rounded-2xl">
            {count()}
          </span>
        )}
      </button>

      <button
        onClick={toggleBackgroundMusic}
        className="fixed bottom-8 left-8 flex items-center justify-center w-14 h-14 bg-card] border border-border hover:border-amber-400 rounded-2xl shadow-2xl transition-all active:scale-95 z-50"
        title={isMusicPlaying ? "Вимкнути музику" : "Увімкнути музику"}
      >
        <span className="text-2xl transition-transform">
          {isMusicPlaying ? '🔊' : '🔇'}
        </span>
      </button>
    </div>
  );
}