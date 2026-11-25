import React, { useState } from 'react';
import { Deal, Lead } from '../types';
import {
  DollarSign,
  Plus,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Building,
  User,
  Sparkles,
  Trophy,
  Calendar,
  CheckSquare,
  MessageSquare,
  TrendingUp,
} from 'lucide-react';

interface PipelineCRMProps {
  deals: Deal[];
  leads: Lead[];
  onAddDeal: (dealData: Partial<Deal>) => void;
  onUpdateDeal: (id: string, updated: Partial<Deal>) => void;
  onRefresh?: () => void;
}

export const PipelineCRM: React.FC<PipelineCRMProps> = ({
  deals,
  leads,
  onAddDeal,
  onUpdateDeal,
  onRefresh,
}) => {
  const [selectedFunnel, setSelectedFunnel] = useState('funnel-inbound');
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskType, setTaskType] = useState<'call' | 'meeting' | 'email' | 'task'>('call');
  const [dealNote, setDealNote] = useState('');

  // Form State
  const [formTitle, setFormTitle] = useState('');
  const [formLeadId, setFormLeadId] = useState(leads[0]?.id || '');
  const [formValue, setFormValue] = useState('12000');
  const [formStage, setFormStage] = useState<'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'won'>('prospecting');

  const funnels = [
    { id: 'funnel-inbound', name: 'Vendas Inbound (Marketing Leads)' },
    { id: 'funnel-outbound', name: 'Prospecção Ativa (Outbound B2B)' },
  ];

  const stages: Array<{ id: Deal['stage_id']; title: string; color: string; prob: number }> = [
    { id: 'prospecting', title: 'Prospecção', color: 'border-slate-300', prob: 10 },
    { id: 'qualification', title: 'Qualificação', color: 'border-blue-400', prob: 30 },
    { id: 'proposal', title: 'Proposta Comercial', color: 'border-purple-400', prob: 60 },
    { id: 'negotiation', title: 'Negociação', color: 'border-amber-400', prob: 80 },
    { id: 'won', title: 'Fechado / Ganho', color: 'border-emerald-400', prob: 100 },
  ];

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const lead = leads.find((l) => l.id === formLeadId);

    onAddDeal({
      title: formTitle,
      lead_id: formLeadId,
      lead_name: lead?.name || 'Lead',
      lead_email: lead?.email || '',
      funnel_id: selectedFunnel,
      value: Number(formValue) || 0,
      stage_id: formStage,
      status: formStage === 'won' ? 'won' : 'open',
    });

    setFormTitle('');
    setShowCreateModal(false);
  };

  const handleAdvanceStage = (deal: Deal) => {
    const stageIds: Deal['stage_id'][] = ['prospecting', 'qualification', 'proposal', 'negotiation', 'won'];
    const currIdx = stageIds.indexOf(deal.stage_id);
    if (currIdx < stageIds.length - 1) {
      const nextStage = stageIds[currIdx + 1];
      onUpdateDeal(deal.id, {
        stage_id: nextStage,
        status: nextStage === 'won' ? 'won' : 'open',
      });
      if (nextStage === 'won') {
        handleWinDeal(deal);
      }
    }
  };

  const handleWinDeal = async (deal: Deal) => {
    try {
      await fetch(`http://localhost:4000/api/deals/${deal.id}/win`, { method: 'POST' });
      onUpdateDeal(deal.id, { stage_id: 'won', status: 'won' });
      if (onRefresh) onRefresh();
    } catch (e) {
      console.error(e);
    }
  };

  const handleLoseDeal = async (deal: Deal) => {
    try {
      await fetch(`http://localhost:4000/api/deals/${deal.id}/lose`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loss_reason: 'Preço / Orçamento' }),
      });
      onUpdateDeal(deal.id, { stage_id: 'lost', status: 'lost' });
      if (onRefresh) onRefresh();
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddTask = async (deal: Deal) => {
    if (!taskTitle.trim()) return;
    try {
      const res = await fetch(`http://localhost:4000/api/deals/${deal.id}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: taskTitle.trim(), type: taskType }),
      });
      const data = await res.json();
      if (data.task) {
        const updatedTasks = [data.task, ...(deal.tasks || [])];
        onUpdateDeal(deal.id, { tasks: updatedTasks });
        if (selectedDeal?.id === deal.id) {
          setSelectedDeal({ ...selectedDeal, tasks: updatedTasks });
        }
      }
      setTaskTitle('');
    } catch (e) {
      console.error(e);
    }
  };

  // Funnel calculations
  const openDeals = deals.filter((d) => d.status !== 'lost');
  const totalOpenValue = openDeals.filter((d) => d.status === 'open').reduce((acc, d) => acc + (d.value || 0), 0);
  const totalWonValue = deals.filter((d) => d.status === 'won').reduce((acc, d) => acc + (d.value || 0), 0);

  // Forecast ponderado: valor * probabilidade da etapa
  const weightedForecast = openDeals.reduce((acc, d) => {
    const st = stages.find((s) => s.id === d.stage_id);
    const prob = st ? st.prob : 20;
    return acc + (d.value || 0) * (prob / 100);
  }, 0);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 select-none">
      {/* Header & Funnel Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-2xl font-bold text-slate-800">Funil de Vendas (CRM)</h2>
            <select
              value={selectedFunnel}
              onChange={(e) => setSelectedFunnel(e.target.value)}
              className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-slate-700 shadow-2xs"
            >
              {funnels.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Oportunidades geradas automaticamente por formulários e ações de workflow (CRMOP, MKSAL)
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold flex items-center space-x-2 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Nova Oportunidade</span>
        </button>
      </div>

      {/* KPI Top Bar: Pipeline Financial Forecast */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex justify-between items-center">
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase">Total em Aberto</p>
            <h3 className="text-xl font-bold text-slate-800 mt-0.5">{formatCurrency(totalOpenValue)}</h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex justify-between items-center">
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase">Previsão Ponderada (Forecast)</p>
            <h3 className="text-xl font-bold text-brand-600 mt-0.5">{formatCurrency(weightedForecast)}</h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex justify-between items-center">
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase">Receita Fechada / Ganhos</p>
            <h3 className="text-xl font-bold text-emerald-600 mt-0.5">{formatCurrency(totalWonValue)}</h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Trophy className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto min-h-[550px]">
        {stages.map((stage) => {
          const stageDeals = deals.filter((d) => d.stage_id === stage.id && d.status !== 'lost');
          const stageTotal = stageDeals.reduce((acc, d) => acc + (d.value || 0), 0);

          return (
            <div
              key={stage.id}
              className="bg-slate-100/70 rounded-2xl p-3 flex flex-col border border-slate-200"
            >
              {/* Column Header */}
              <div className={`p-3 bg-white rounded-xl border-t-4 ${stage.color} shadow-2xs mb-3`}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-1.5">
                    <h4 className="text-xs font-bold text-slate-800">{stage.title}</h4>
                    <span className="text-[10px] text-slate-400">({stage.prob}%)</span>
                  </div>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {stageDeals.length}
                  </span>
                </div>
                <p className="text-xs font-semibold text-brand-600 mt-1">
                  {formatCurrency(stageTotal)}
                </p>
              </div>

              {/* Deal Cards */}
              <div className="space-y-2.5 flex-1 overflow-y-auto">
                {stageDeals.map((deal) => (
                  <div
                    key={deal.id}
                    onClick={() => setSelectedDeal(deal)}
                    className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all cursor-pointer space-y-2.5"
                  >
                    <div className="flex justify-between items-start">
                      <h5 className="text-xs font-bold text-slate-800 line-clamp-1">{deal.title}</h5>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded shrink-0 ml-1">
                        {formatCurrency(deal.value)}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-500 space-y-0.5">
                      <p className="flex items-center text-slate-700 font-medium">
                        <User className="w-3 h-3 mr-1 text-slate-400" />
                        {deal.lead_name}
                      </p>
                      <p className="text-[10px] text-slate-400">Resp: {deal.owner_name}</p>
                    </div>

                    {/* Pending tasks count badge */}
                    {deal.tasks && deal.tasks.length > 0 && (
                      <div className="inline-flex items-center text-[10px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                        <CheckSquare className="w-3 h-3 mr-1" />
                        <span>{deal.tasks.length} tarefa(s) agendada(s)</span>
                      </div>
                    )}

                    {/* Quick Stage Controls */}
                    {stage.id !== 'won' && (
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-semibold">
                        <div className="flex space-x-1.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleWinDeal(deal);
                            }}
                            className="text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center space-x-0.5"
                          >
                            <Trophy className="w-3 h-3 mr-0.5" />
                            <span>Ganhar</span>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleLoseDeal(deal);
                            }}
                            className="text-rose-600 hover:text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded"
                          >
                            Perder
                          </button>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAdvanceStage(deal);
                          }}
                          className="text-brand-600 hover:text-brand-700 flex items-center space-x-0.5"
                        >
                          <span>Avançar</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Drawer: Detailed Deal View with Tasks and Internal Notes */}
      {selectedDeal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-800">{selectedDeal.title}</h3>
                  <p className="text-xs text-slate-400">Lead: {selectedDeal.lead_name}</p>
                </div>
                <button
                  onClick={() => setSelectedDeal(null)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Deal Value and Probability */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex justify-between items-center text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Valor Total</span>
                  <span className="text-base font-bold text-emerald-700">{formatCurrency(selectedDeal.value)}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 block text-[10px] uppercase">Status</span>
                  <span className="font-semibold text-slate-700 capitalize">{selectedDeal.status === 'won' ? 'Ganho 🏆' : selectedDeal.status}</span>
                </div>
              </div>

              {/* Add Sales Task */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Agendar Tarefa de Vendas
                </h4>
                <div className="space-y-2">
                  <div className="flex space-x-2">
                    <select
                      value={taskType}
                      onChange={(e) => setTaskType(e.target.value as any)}
                      className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5"
                    >
                      <option value="call">📞 Ligação</option>
                      <option value="meeting">📅 Reunião</option>
                      <option value="email">✉️ Email</option>
                      <option value="task">📝 Tarefa</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Ex: Apresentar proposta comercial"
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      className="flex-1 text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <button
                    onClick={() => handleAddTask(selectedDeal)}
                    className="w-full py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold"
                  >
                    Agendar Tarefa
                  </button>
                </div>

                {/* Tasks List */}
                <div className="space-y-1.5 pt-2">
                  {(selectedDeal.tasks || []).map((t) => (
                    <div
                      key={t.id}
                      className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs flex justify-between items-center"
                    >
                      <span className="font-medium text-slate-700">{t.title}</span>
                      <span className="text-[10px] text-slate-400 capitalize">{t.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Create Deal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Nova Oportunidade</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Título da Negociação</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Contrato Anual CRM"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Lead / Contato Vinculado</label>
                <select
                  value={formLeadId}
                  onChange={(e) => setFormLeadId(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                >
                  {leads.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} - {l.company || l.email}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Valor da Negociação (R$)</label>
                <input
                  type="number"
                  required
                  value={formValue}
                  onChange={(e) => setFormValue(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Etapa Inicial</label>
                <select
                  value={formStage}
                  onChange={(e) => setFormStage(e.target.value as any)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                >
                  <option value="prospecting">Prospecção</option>
                  <option value="qualification">Qualificação</option>
                  <option value="proposal">Proposta Comercial</option>
                  <option value="negotiation">Negociação</option>
                  <option value="won">Fechado / Ganho</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-3 py-1.5 text-xs text-slate-500"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-600 text-white rounded-lg text-xs font-semibold"
                >
                  Salvar Oportunidade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
