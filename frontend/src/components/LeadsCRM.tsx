import React, { useState } from 'react';
import { Lead } from '../types';
import {
  UserPlus,
  Search,
  Filter,
  Tag,
  Phone,
  Mail,
  Building,
  Calendar,
  CheckCircle,
  Clock,
  Sparkles,
  Download,
  Flame,
  Globe,
  MessageSquare,
  Send,
} from 'lucide-react';

interface LeadsCRMProps {
  leads: Lead[];
  onAddLead: (leadData: Partial<Lead>) => void;
  onUpdateLead: (id: string, updated: Partial<Lead>) => void;
}

export const LeadsCRM: React.FC<LeadsCRMProps> = ({ leads, onAddLead, onUpdateLead }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStage, setSelectedStage] = useState('ALL');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showConversionModal, setShowConversionModal] = useState(false);
  const [newTagInput, setNewTagInput] = useState('');
  const [noteInput, setNoteInput] = useState('');

  // Form Lead state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formStage, setFormStage] = useState<'Lead' | 'Qualificado' | 'Oportunidade' | 'Cliente'>('Lead');

  // Form Conversion Simulator state
  const [convName, setConvName] = useState('Fernanda Lima');
  const [convEmail, setConvEmail] = useState('fernanda.lima@varejotech.com');
  const [convCompany, setConvCompany] = useState('VarejoTech Soluções');
  const [convPhone, setConvPhone] = useState('+55 11 98888-7766');
  const [convEvent, setConvEvent] = useState('Download: E-book Estratégias de Automação 2026');

  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.company && l.company.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;
    if (selectedStage !== 'ALL' && l.lifecycle_stage !== selectedStage) return false;
    return true;
  });

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail) return;

    onAddLead({
      name: formName,
      email: formEmail,
      company: formCompany,
      phone: formPhone,
      lifecycle_stage: formStage,
      tags: ['inbound-manual'],
      lead_scoring: { profile: 'B', score: 45 },
    });

    setFormName('');
    setFormEmail('');
    setFormCompany('');
    setFormPhone('');
    setShowCreateModal(false);
  };

  const handleSimulateConversion = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:4000/api/conversions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: convEmail,
          name: convName,
          company: convCompany,
          phone: convPhone,
          conversion_identifier: convEvent,
        }),
      });
      onAddLead({
        name: convName,
        email: convEmail,
        company: convCompany,
        phone: convPhone,
        lifecycle_stage: 'Lead',
        tags: ['inbound-conversao', 'ebook-2026'],
        lead_scoring: { profile: 'A', score: 65 },
      });
    } catch (e) {
      console.error(e);
    }
    setShowConversionModal(false);
  };

  const handleAddTagToLead = (lead: Lead) => {
    if (!newTagInput.trim()) return;
    const updatedTags = [...lead.tags, newTagInput.trim()];
    onUpdateLead(lead.id, { tags: updatedTags });
    if (selectedLead?.id === lead.id) {
      setSelectedLead({ ...selectedLead, tags: updatedTags });
    }
    setNewTagInput('');
  };

  const handleAddNote = async (lead: Lead) => {
    if (!noteInput.trim()) return;
    const newAct = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: `Nota da equipe: ${noteInput.trim()}`,
    };
    const updatedLog = [newAct, ...lead.activity_log];
    onUpdateLead(lead.id, { activity_log: updatedLog });
    if (selectedLead?.id === lead.id) {
      setSelectedLead({ ...selectedLead, activity_log: updatedLog });
    }
    setNoteInput('');
  };

  const handleExportCSV = () => {
    window.open('http://localhost:4000/api/leads/export/csv', '_blank');
  };

  const getStageBadge = (stage: string) => {
    switch (stage) {
      case 'Cliente':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Oportunidade':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Qualificado':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  const getProfileBadge = (profile?: string) => {
    switch (profile) {
      case 'A':
        return 'bg-emerald-500 text-white';
      case 'B':
        return 'bg-teal-500 text-white';
      case 'C':
        return 'bg-amber-500 text-white';
      default:
        return 'bg-slate-400 text-white';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 select-none">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Base de Leads & Contatos</h2>
          <p className="text-xs text-slate-500">
            Segmentação, ciclo de vida, Lead Scoring (Perfil + Interesse) e histórico LGPD
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-2xs transition-all"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Exportar CSV</span>
          </button>
          <button
            onClick={() => setShowConversionModal(true)}
            className="px-3.5 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-2xs transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Simular Conversão Webhook</span>
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-sm"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Cadastrar Lead</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filtrar por nome, email ou empresa..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-brand-500 focus:outline-none"
          />
        </div>

        {/* Stage Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto">
          {['ALL', 'Lead', 'Qualificado', 'Oportunidade', 'Cliente'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStage(st)}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                selectedStage === st
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st === 'ALL' ? 'Todos os Estágios' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase text-slate-500 tracking-wider">
            <tr>
              <th className="px-6 py-3.5">Contato / Empresa</th>
              <th className="px-6 py-3.5">Lead Scoring</th>
              <th className="px-6 py-3.5">Estágio</th>
              <th className="px-6 py-3.5">Tags</th>
              <th className="px-6 py-3.5">Responsável</th>
              <th className="px-6 py-3.5 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredLeads.map((lead) => {
              const profile = lead.lead_scoring?.profile || 'B';
              const score = lead.lead_scoring?.score ?? 50;
              return (
                <tr
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-800">{lead.name}</div>
                    <div className="text-xs text-slate-400 flex items-center space-x-2 mt-0.5">
                      <span>{lead.email}</span>
                      {lead.company && <span>• {lead.company}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2.5">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${getProfileBadge(profile)}`}>
                        {profile}
                      </span>
                      <div className="w-24 bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-brand-500 h-2 rounded-full transition-all"
                          style={{ width: `${score}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-slate-700">{score} pts</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getStageBadge(
                        lead.lifecycle_stage
                      )}`}
                    >
                      {lead.lifecycle_stage}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {lead.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-slate-700">
                    {lead.owner_name || 'Gestor de Contas'}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedLead(lead);
                      }}
                      className="text-xs font-semibold text-brand-600 hover:text-brand-700"
                    >
                      Ver Perfil →
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Drawer: Detailed Lead Profile & Activity Log */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-bold text-slate-800">{selectedLead.name}</h3>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${getProfileBadge(selectedLead.lead_scoring?.profile)}`}>
                      {selectedLead.lead_scoring?.profile || 'B'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{selectedLead.email}</p>
                </div>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-semibold"
                >
                  ✕
                </button>
              </div>

              {/* Lead Scoring Box */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-700 mb-2">
                  <span className="flex items-center"><Flame className="w-4 h-4 text-amber-500 mr-1" /> Termômetro de Interesse</span>
                  <span>{selectedLead.lead_scoring?.score ?? 50} / 100 pontos</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-brand-500 h-2.5 rounded-full transition-all"
                    style={{ width: `${selectedLead.lead_scoring?.score ?? 50}%` }}
                  ></div>
                </div>
              </div>

              {/* Quick Info & Custom Fields */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Empresa:</span>
                  <span className="font-semibold text-slate-700">{selectedLead.company || 'Não informada'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Telefone:</span>
                  <span className="font-semibold text-slate-700">{selectedLead.phone || 'Não informado'}</span>
                </div>
                {selectedLead.custom_fields?.website && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Website:</span>
                    <span className="font-semibold text-brand-600">{selectedLead.custom_fields.website}</span>
                  </div>
                )}
                {selectedLead.custom_fields?.segment && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Segmento:</span>
                    <span className="font-semibold text-slate-700">{selectedLead.custom_fields.segment}</span>
                  </div>
                )}
                {selectedLead.custom_fields?.city && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Localização:</span>
                    <span className="font-semibold text-slate-700">{selectedLead.custom_fields.city} / {selectedLead.custom_fields.state}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-1">
                  <span className="text-slate-400">Estágio no Funil:</span>
                  <select
                    value={selectedLead.lifecycle_stage}
                    onChange={(e) => {
                      const newStage = e.target.value as any;
                      onUpdateLead(selectedLead.id, { lifecycle_stage: newStage });
                      setSelectedLead({ ...selectedLead, lifecycle_stage: newStage });
                    }}
                    className="border border-slate-200 rounded px-2 py-0.5 text-xs font-semibold"
                  >
                    <option value="Lead">Lead</option>
                    <option value="Qualificado">Qualificado</option>
                    <option value="Oportunidade">Oportunidade</option>
                    <option value="Cliente">Cliente</option>
                  </select>
                </div>
              </div>

              {/* Add Note */}
              <div className="space-y-2 pt-2 border-t">
                <label className="text-xs font-semibold text-slate-700 block">Registrar Nota de Atendimento</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Ex: Lead solicitou demonstração na quinta-feira"
                    className="flex-1 text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                  />
                  <button
                    onClick={() => handleAddNote(selectedLead)}
                    className="px-3 py-1 bg-slate-900 text-white rounded-lg text-xs font-semibold flex items-center space-x-1"
                  >
                    <Send className="w-3 h-3" />
                    <span>Salvar</span>
                  </button>
                </div>
              </div>

              {/* Activity Log / Timeline */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Histórico de Atividades & Automação
                </h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {selectedLead.activity_log.map((act) => (
                    <div
                      key={act.id}
                      className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1"
                    >
                      <p className="font-medium text-slate-800">{act.action}</p>
                      <p className="text-[10px] text-slate-400">
                        {new Date(act.timestamp).toLocaleString('pt-BR')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Simulate Webhook Conversion */}
      {showConversionModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center space-x-2 mb-2">
              <Sparkles className="w-5 h-5 text-teal-600" />
              <h3 className="text-lg font-bold text-slate-800">Simulador de Conversão Webhook</h3>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Simula o preenchimento de formulário em uma Landing Page externa via POST <code>/api/conversions</code>. Se houver workflow ativo com gatilho, ele será executado!
            </p>
            <form onSubmit={handleSimulateConversion} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Evento / Nome do Formulário</label>
                <input
                  type="text"
                  required
                  value={convEvent}
                  onChange={(e) => setConvEvent(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Nome do Lead</label>
                <input
                  type="text"
                  required
                  value={convName}
                  onChange={(e) => setConvName(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={convEmail}
                  onChange={(e) => setConvEmail(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Empresa</label>
                <input
                  type="text"
                  value={convCompany}
                  onChange={(e) => setConvCompany(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowConversionModal(false)}
                  className="px-3 py-1.5 text-xs text-slate-500"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg text-xs font-semibold shadow-xs"
                >
                  Disparar Conversão →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create Lead Manually */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Novo Lead</h3>
            <form onSubmit={handleCreateLead} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Empresa</label>
                <input
                  type="text"
                  value={formCompany}
                  onChange={(e) => setFormCompany(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Telefone</label>
                <input
                  type="text"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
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
                  Salvar Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
