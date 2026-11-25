import React from 'react';
import {
  Users,
  GitBranch,
  DollarSign,
  MailCheck,
  MousePointerClick,
  TrendingUp,
  ArrowRight,
  Clock,
  Sparkles,
  Trophy,
  Activity,
  Send,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import { DashboardMetrics, Lead, Workflow } from '../types';

interface DashboardProps {
  metrics: DashboardMetrics | null;
  leads: Lead[];
  workflows: Workflow[];
  onNavigate: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ metrics, leads, workflows, onNavigate }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const funnel = metrics?.marketingFunnel || {
    visitors: 1400,
    leads: leads.length,
    opportunities: leads.filter((l) => l.lifecycle_stage === 'Oportunidade').length,
    customers: leads.filter((l) => l.lifecycle_stage === 'Cliente').length,
    conversionRates: {
      visitorToLead: '3.8%',
      leadToOpportunity: '40.0%',
      opportunityToCustomer: '25.0%',
    },
  };

  const recentActivities = metrics?.recentActivityFeed || [
    { id: '1', timestamp: new Date().toISOString(), action: 'Oportunidade criada no funil para Carlos Alberto' },
    { id: '2', timestamp: new Date().toISOString(), action: 'Email aberto: Boas-vindas (+15 pts)' },
    { id: '3', timestamp: new Date().toISOString(), action: 'Lead entrou no fluxo de Onboarding' },
  ];

  const topCampaigns = metrics?.topCampaigns || [
    { id: '1', title: 'Boas-vindas - Apresentação da Plataforma', sent: 142, opened: 94, clicked: 48, openRate: '66.2%', clickRate: '33.8%' },
    { id: '2', title: 'Nutrição 02 - Case de Sucesso e ROI', sent: 98, opened: 61, clicked: 27, openRate: '62.2%', clickRate: '27.5%' },
  ];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto select-none">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-900 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 rounded-full text-xs font-semibold text-teal-300 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sistema Totalmente Reconstruído • Motor de Workflows Conectado</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Painel de Métricas & Performance</h2>
          <p className="text-slate-300 text-sm mt-1 max-w-xl">
            Acompanhe o funil de conversão completo (Visitantes → Leads → Oportunidades → Clientes), taxas de abertura de email e previsão ponderada de vendas.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onNavigate('workflows')}
            className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-medium text-xs transition-all shadow-md flex items-center space-x-1.5"
          >
            <GitBranch className="w-4 h-4" />
            <span>Editor de Workflows</span>
          </button>
          <button
            onClick={() => onNavigate('pipeline')}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium text-xs transition-all shadow-md flex items-center space-x-1.5"
          >
            <Trophy className="w-4 h-4" />
            <span>Funil de Vendas</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Base de Leads</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">{metrics?.totalLeads ?? leads.length}</h3>
            <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-1" />
              100% com Lead Scoring
            </p>
          </div>
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Workflows Ativos</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">{metrics?.activeWorkflows ?? workflows.length}</h3>
            <p className="text-xs text-teal-600 font-medium mt-1">46 tipos de blocos ativos</p>
          </div>
          <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center">
            <GitBranch className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Previsão Ponderada (Forecast)</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {formatCurrency(metrics?.financialForecast?.weightedForecast ?? 24500)}
            </h3>
            <p className="text-xs text-emerald-600 font-medium mt-1">
              {metrics?.totalDeals ?? 2} oportunidades no CRM
            </p>
          </div>
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Taxa Média de Abertura</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">{metrics?.emailMetrics.openRate ?? '64.5%'}</h3>
            <p className="text-xs text-slate-500 mt-1 flex items-center">
              <MousePointerClick className="w-3.5 h-3.5 mr-1 text-slate-400" />
              Cliques: {metrics?.emailMetrics.clickRate ?? '31.2%'}
            </p>
          </div>
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <MailCheck className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Full Marketing to Sales Funnel Visualization */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-800">Funil Completo (Marketing → Vendas)</h3>
            <p className="text-xs text-slate-500">
              Taxa de conversão de ponta a ponta desde os visitantes até os clientes fechados
            </p>
          </div>
          <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
            Taxa Geral: {((funnel.customers / Math.max(1, funnel.visitors)) * 100).toFixed(2)}%
          </span>
        </div>

        {/* Funnel Visual Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
          {/* Step 1: Visitantes */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">01. Visitantes</span>
            <h4 className="text-xl font-bold text-slate-800">{funnel.visitors.toLocaleString('pt-BR')}</h4>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-slate-400 h-2 rounded-full w-full"></div>
            </div>
            <p className="text-[11px] text-slate-500">Tráfego de canais e landing pages</p>
          </div>

          {/* Step 2: Leads */}
          <div className="bg-teal-50/60 p-4 rounded-xl border border-teal-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">02. Leads</span>
              <span className="text-[10px] font-bold text-teal-800 bg-teal-100 px-1.5 py-0.5 rounded">
                {funnel.conversionRates.visitorToLead}
              </span>
            </div>
            <h4 className="text-xl font-bold text-teal-900">{funnel.leads}</h4>
            <div className="w-full bg-teal-200 rounded-full h-2">
              <div className="bg-teal-500 h-2 rounded-full w-3/4"></div>
            </div>
            <p className="text-[11px] text-teal-700">Formulários e conversões</p>
          </div>

          {/* Step 3: Oportunidades */}
          <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">03. Oportunidades</span>
              <span className="text-[10px] font-bold text-blue-800 bg-blue-100 px-1.5 py-0.5 rounded">
                {funnel.conversionRates.leadToOpportunity}
              </span>
            </div>
            <h4 className="text-xl font-bold text-blue-900">{funnel.opportunities}</h4>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full w-1/2"></div>
            </div>
            <p className="text-[11px] text-blue-700">Qualificados no funil de vendas</p>
          </div>

          {/* Step 4: Clientes */}
          <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">04. Clientes</span>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">
                {funnel.conversionRates.opportunityToCustomer}
              </span>
            </div>
            <h4 className="text-xl font-bold text-emerald-900">{funnel.customers}</h4>
            <div className="w-full bg-emerald-200 rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full w-1/3"></div>
            </div>
            <p className="text-[11px] text-emerald-700">Contratos fechados e ganhos</p>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Top Campaigns Performance & Real-Time CRM Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Campaigns Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-800">Desempenho das Campanhas de Email</h3>
              <p className="text-xs text-slate-500">Métricas de abertura e clique em tempo real</p>
            </div>
            <button
              onClick={() => onNavigate('emails')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center"
            >
              Ver Todas <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Campanha</th>
                  <th className="py-2.5 px-3 text-center">Envios</th>
                  <th className="py-2.5 px-3 text-center">Abertura</th>
                  <th className="py-2.5 px-3 text-center">Cliques</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topCampaigns.map((camp) => (
                  <tr key={camp.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-3 font-semibold text-slate-800">{camp.title}</td>
                    <td className="py-3 px-3 text-center">{camp.sent}</td>
                    <td className="py-3 px-3 text-center">
                      <span className="font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {camp.openRate}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className="font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                        {camp.clickRate}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live CRM Activity Feed */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-800 flex items-center">
                <Activity className="w-4 h-4 text-emerald-500 mr-1.5 animate-pulse" />
                Feed de Atividades
              </h3>
              <p className="text-xs text-slate-500">Eventos em tempo real da plataforma</p>
            </div>
          </div>

          <div className="space-y-2.5 max-h-72 overflow-y-auto">
            {recentActivities.map((act) => (
              <div
                key={act.id}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-0.5"
              >
                <p className="font-medium text-slate-800 line-clamp-2">{act.action}</p>
                <p className="text-[10px] text-slate-400">
                  {new Date(act.timestamp).toLocaleTimeString('pt-BR')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
