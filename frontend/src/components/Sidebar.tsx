import React, { useState } from 'react';
import {
  Home,
  Users,
  Mail,
  Zap,
  MessageSquare,
  GitBranch,
  DollarSign,
  BarChart3,
  ChevronRight,
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab }) => {
  const [activeFlyout, setActiveFlyout] = useState<string | null>(null);

  const navItems = [
    { id: 'dashboard', label: 'Início', icon: Home },
    {
      id: 'leads',
      label: 'Contatos',
      icon: Users,
      flyout: [
        { id: 'leads', label: 'Base de Leads', badge: '44.001' },
        { id: 'segmentacoes', label: 'Segmentação de Leads' },
        { id: 'campos', label: 'Campos Personalizados' },
        { id: 'lead_scoring', label: 'Lead Scoring' },
        { id: 'lead_tracking', label: 'Lead Tracking' },
      ],
    },
    {
      id: 'emails',
      label: 'Canais',
      icon: Mail,
      flyout: [
        { id: 'emails', label: 'Email Marketing', badge: '698' },
        { id: 'whatsapp', label: 'WhatsApp', badge: 'NOVO' },
        { id: 'sms', label: 'SMS Marketing' },
        { id: 'chat', label: 'Chat / Mensagens' },
      ],
    },
    {
      id: 'conversao',
      label: 'Conversão',
      icon: Zap,
      flyout: [
        { id: 'lps', label: 'Landing Pages' },
        { id: 'popups', label: 'Pop-ups' },
        { id: 'forms', label: 'Formulários Incorporáveis' },
        { id: 'wpp_btn', label: 'Botões de WhatsApp' },
      ],
    },
    {
      id: 'sociais',
      label: 'Mídias Sociais',
      icon: MessageSquare,
      flyout: [
        { id: 'posts', label: 'Postagens e Agendamento' },
        { id: 'calendar', label: 'Calendário Editorial' },
      ],
    },
    {
      id: 'workflows',
      label: 'Automação',
      icon: GitBranch,
      flyout: [
        { id: 'workflows', label: 'Fluxos de Automação', badge: '6 Ativos' },
        { id: 'workflows_new', label: '+ Criar Novo Fluxo' },
        { id: 'templates', label: 'Biblioteca de Modelos' },
      ],
    },
    {
      id: 'pipeline',
      label: 'Vender',
      icon: DollarSign,
      flyout: [
        { id: 'pipeline', label: 'Funil de Vendas (Kanban)', badge: '5 Etapas' },
        { id: 'deals_new', label: '+ Nova Oportunidade' },
        { id: 'forecast', label: 'Previsão de Vendas (Forecast)' },
      ],
    },
    {
      id: 'analise',
      label: 'Análise',
      icon: BarChart3,
      flyout: [
        { id: 'dashboard', label: 'Painel de Performance Geral' },
        { id: 'channels_perf', label: 'Performance de Canais' },
        { id: 'top_pages', label: 'Páginas Mais Acessadas' },
      ],
    },
  ];

  return (
    <aside className="w-14 bg-[#0b2535] flex flex-col items-center py-3 space-y-3 shrink-0 text-slate-400 select-none relative z-30">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id || (item.flyout && item.flyout.some(f => f.id === currentTab));
        const hasFlyout = !!item.flyout;

        return (
          <div key={item.id} className="relative group">
            <button
              onClick={() => {
                if (hasFlyout) {
                  setActiveFlyout(activeFlyout === item.id ? null : item.id);
                } else {
                  setCurrentTab(item.id);
                  setActiveFlyout(null);
                }
              }}
              className={`p-2.5 rounded-lg transition ${
                isActive
                  ? 'bg-[#00c0db] text-[#0b2535] font-bold shadow-md'
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
              title={item.label}
            >
              <Icon className="w-5 h-5" />
            </button>

            {/* Submenu Flyout ao Clicar */}
            {hasFlyout && activeFlyout === item.id && (
              <div className="absolute left-14 top-0 bg-white rounded-xl shadow-2xl border border-slate-200 w-64 py-2 z-50 text-sm animate-in fade-in slide-in-from-left-2">
                <div className="px-4 py-2 text-xs font-bold text-[#5a6e85] uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                  <span>{item.label}</span>
                  <button onClick={() => setActiveFlyout(null)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
                </div>
                <div className="py-1">
                  {item.flyout!.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        if (sub.id === 'workflows_new' || sub.id === 'deals_new') {
                          setCurrentTab(sub.id.startsWith('workflow') ? 'workflows' : 'pipeline');
                        } else {
                          setCurrentTab(sub.id);
                        }
                        setActiveFlyout(null);
                      }}
                      className="w-full px-4 py-2 text-left text-slate-700 hover:bg-sky-50 hover:text-sky-900 font-semibold flex items-center justify-between transition"
                    >
                      <span>{sub.label}</span>
                      {sub.badge && (
                        <span className="text-[10px] bg-sky-100 text-sky-800 font-extrabold px-1.5 py-0.5 rounded">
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
