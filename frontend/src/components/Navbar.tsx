import React from 'react';
import { Sparkles, Grid, Bell, Settings } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onRefresh?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab }) => {
  return (
    <header className="h-14 bg-[#0b2535] px-4 flex items-center justify-between border-b border-slate-800 text-white shrink-0 select-none">
      {/* Esquerda: Logo Oficial */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 cursor-pointer hover:opacity-90 transition">
          <svg className="w-6 h-6 text-[#00c0db] shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="font-extrabold text-lg tracking-tight text-white">RD Marketing</span>
          <span className="text-xs text-slate-400">▾</span>
        </div>
      </div>

      {/* Direita: Utilitários & Seletor de Conta */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-1 text-slate-300">
          <button className="p-1.5 hover:bg-slate-800 rounded-full text-[#00c0db]" title="Copiloto de IA">
            <Sparkles className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-slate-800 rounded-full" title="Produtos">
            <Grid className="w-4 h-4" />
          </button>
          <div className="relative">
            <button className="p-1.5 hover:bg-slate-800 rounded-full" title="Notificações">
              <Bell className="w-4 h-4" />
            </button>
            <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
          </div>
          <button className="p-1.5 hover:bg-slate-800 rounded-full" title="Configurações">
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {/* Seletor Oficial de Conta */}
        <div className="flex items-center space-x-2 bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold">
          <span className="w-5 h-5 rounded-full bg-[#00c0db]/20 text-[#00c0db] flex items-center justify-center font-bold text-[10px]">🏢</span>
          <span className="max-w-[200px] truncate">www.sincomercioguarulhos.com.br</span>
          <span className="text-slate-400">▾</span>
        </div>
      </div>
    </header>
  );
};
