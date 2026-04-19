'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {/* Hero */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(at_center,#e8951e10_0%,transparent_70%)]" />
        <div className="text-center z-10 px-6">
          <p className="text-amber-400 text-sm tracking-[0.35em] uppercase animate-fadeInUp">Великдень 2026</p>
          <h1 className="text-7xl md:text-8xl font-bold text-white leading-none mt-4 animate-fadeInUp" style={{ fontFamily: 'var(--font-playfair)' }}>
            Паски<br />з любов’ю
          </h1>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/pasky" className="px-8 py-4 bg-[#e8951e] text-black font-semibold rounded-2xl hover:scale-105 transition-all duration-300">
              Переглянути каталог
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
