import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { BoosterPage } from './pages/BoosterPage';
import CalculatorPage from './pages/CalculatorPage';
import LevelingCalculatorPage from './pages/LevelingCalculatorPage';
import LoginPage from './pages/LoginPage';
import CartPage from './pages/CartPage';
import Header from './components/Header';
import { CartProvider } from './context/CartContext';

export type Page = 'home' | 'admin' | 'booster' | 'leveling-calc' | 'calc-mythic' | 'calc-raid' | 'calc-pvp' | 'calc-gold' | 'login' | 'cart';

export default function App() {
  const [page, setPage] = useState<Page>('home');

  return (
    <CartProvider>
      <div className="min-h-screen text-slate-200">
        <Header currentPage={page} onNavigate={setPage} />
        {page === 'home' && <HomePage onNavigate={setPage} />}
        {page === 'admin' && <AdminPage />}
        {page === 'booster' && <BoosterPage />}
        {page === 'calc-mythic' && <CalculatorPage service="mythic" onNavigate={setPage} />}
        {page === 'calc-raid' && <CalculatorPage service="raid" onNavigate={setPage} />}
        {page === 'calc-pvp' && <CalculatorPage service="pvp" onNavigate={setPage} />}
        {page === 'calc-gold' && <CalculatorPage service="gold" onNavigate={setPage} />}
        {page === 'leveling-calc' && <LevelingCalculatorPage onNavigate={setPage} />}
        {page === 'login' && <LoginPage onNavigate={setPage} />}
        {page === 'cart' && <CartPage onNavigate={setPage} />}
      </div>
    </CartProvider>
  );
}
