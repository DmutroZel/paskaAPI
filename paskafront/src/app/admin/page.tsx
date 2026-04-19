'use client';

import { useEffect, useState } from 'react';

interface Order {
  id: number;
  order_id: string;
  customer_name: string;
  phone: string;
  address: string;
  items: any[];
  total: number;
  created_at: string;
  status?: string;
}

export default function AdminPanel() {
 const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetchOrders();
  }, []);
// Перевірка чи вже увійшов
  useEffect(() => {
    const savedAuth = localStorage.getItem('adminAuthenticated');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
      fetchOrders();
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuthenticated', 'true');
      setError('');
      fetchOrders();
    } else {
      setError('Невірний пароль');
    }
  };
  const fetchOrders = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/orders');
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Помилка завантаження замовлень:", err);
    } finally {
      setLoading(false);
    }
  };



  if (loading) {
    return <div className="min-h-screen bg-[#0f0a04] flex items-center justify-center text-white">Завантаження адмінки...</div>;
  }
if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0f0a04] flex items-center justify-center">
        <div className="bg-[#1a1106] border border-[#3a2a10] rounded-3xl p-10 w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-8 text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
            Вхід в адмінку
          </h1>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-amber-300 text-sm mb-2">Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-4 bg-[#0f0a04] border border-[#3a2a10] rounded-2xl text-white focus:border-amber-400 outline-none"
                placeholder="Введіть пароль"
                required
              />
            </div>

            {error && <p className="text-red-400 text-center">{error}</p>}

            <button
              type="submit"
              className="w-full py-4 bg-[#e8951e] hover:bg-amber-400 text-black font-bold rounded-2xl transition-all active:scale-95"
            >
              Увійти
            </button>
          </form>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#0f0a04] p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
            Адмін-панель
          </h1>
          <button 
            onClick={fetchOrders}
            className="px-6 py-3 bg-amber-400 text-black rounded-2xl font-medium hover:bg-amber-500 transition"
          >
            Оновити список
          </button>
        </div>

        <div className="mb-6">
         
        </div>

        <div className="bg-[#1a1106] border border-[#3a2a10] rounded-3xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-[#211608] border-b border-[#3a2a10]">
              <tr>
                <th className="p-5 text-amber-400">Номер</th>
                <th className="p-5 text-amber-400">Дата</th>
                <th className="p-5 text-amber-400">Клієнт</th>
                <th className="p-5 text-amber-400">Телефон</th>
                <th className="p-5 text-amber-400">Адреса</th>
                <th className="p-5 text-amber-400">Сума</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-[#3a2a10] hover:bg-[#211608]">
                  <td className="p-5 font-mono text-white">{order.order_id}</td>
                  <td className="p-5 text-amber-200">
                    {new Date(order.created_at).toLocaleDateString('uk-UA')}
                  </td>
                  <td className="p-5 text-white">{order.customer_name}</td>
                  <td className="p-5 text-amber-200">{order.phone}</td>
                  <td className="p-5 text-amber-200">{order.address}</td>
                  <td className="p-5 font-bold text-[#e8951e]">{order.total} ₴</td>
                </tr>
              ))}
            </tbody>
          </table>

         
        </div>
      </div>
    </div>
  );
}