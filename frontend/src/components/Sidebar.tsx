import React, { useState } from 'react';
import {
  Home, Bell, Users, PhoneCall, FolderOpen, Building2,
  Calendar, GraduationCap, BarChart3, UsersRound, Settings,
} from 'lucide-react';
import { MENU_GROUPS } from '../config/menu';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  inicio: Home,
  central: Bell,
  leads: Users,
  'prospeccao-ativa': PhoneCall,
  secretaria: FolderOpen,
  imoveis: Building2,
  agenda: Calendar,
  universidade: GraduationCap,
  relatorios: BarChart3,
  equipe: UsersRound,
  configuracoes: Settings,
};

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab }) => {
  const [activeFlyout, setActiveFlyout] = useState<string | null>(null);
  const groups = MENU_GROUPS.filter((g) => g.visible !== false);

  return (
    <aside className="w-14 bg-[#171717] flex flex-col items-center py-3 space-y-2 shrink-0 text-slate-400 select-none relative z-30 overflow-y-auto">
      {groups.map((group) => {
        const Icon = ICONS[group.id] ?? Home;
        const items = group.items.filter((i) => i.visible !== false);
        const isActive = items.some((i) => i.id === currentTab);
        return (
          <div key={group.id} className="relative group">
            <button
              onClick={() => setActiveFlyout(activeFlyout === group.id ? null : group.id)}
              className={`p-2.5 rounded-lg transition ${
                isActive
                  ? 'bg-[#9e0c38] text-white font-bold shadow-md'
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
              title={group.label}
              aria-label={group.label}
            >
              <Icon className="w-5 h-5" />
            </button>
            {activeFlyout === group.id && (
              <div className="absolute left-14 top-0 bg-white rounded-xl shadow-2xl border border-slate-200 w-72 max-w-[80vw] py-2 z-50 text-sm">
                <div className="px-4 py-2 text-xs font-bold text-[#5a6e85] uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                  <span className="break-words">{group.label}</span>
                  <button onClick={() => setActiveFlyout(null)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
                </div>
                <div className="py-1 max-h-[70vh] overflow-y-auto">
                  {items.map((sub) => (
                    <button
                      key={`${group.id}-${sub.id}-${sub.label}`}
                      onClick={() => { setCurrentTab(sub.id); setActiveFlyout(null); }}
                      className="w-full px-4 py-2 text-left text-slate-700 hover:bg-rose-50 hover:text-[#9e0c38] font-semibold flex items-center justify-between gap-2 transition"
                    >
                      <span className="break-words">{sub.label}</span>
                      {sub.badge && (
                        <span className="text-[10px] bg-rose-100 text-[#9e0c38] font-extrabold px-1.5 py-0.5 rounded shrink-0">
                          {sub.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
};
