import React from 'react';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-boost-800/40 bg-panel py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-boost-400" />
            <span className="font-semibold text-white">GC GAMES</span>
            <span>© {new Date().getFullYear()} Todos os direitos reservados.</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-500">Termos de Serviço</span>
            <span className="text-slate-500">Política de Privacidade</span>
            <span className="text-slate-500">Política de Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
