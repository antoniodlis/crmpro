import React, { useState } from 'react';
import { EmailTemplate, Lead } from '../types';
import {
  Mail,
  Send,
  Eye,
  Plus,
  CheckCircle2,
  BarChart3,
  MousePointer,
  Sparkles,
  Users,
  ExternalLink,
  Flame,
} from 'lucide-react';

interface EmailTemplatesProps {
  emails: EmailTemplate[];
  leads?: Lead[];
  onAddEmail: (emailData: Partial<EmailTemplate>) => void;
  onSendTest: (emailId: string, toEmail: string) => Promise<any>;
  onRefresh?: () => void;
}

export const EmailTemplates: React.FC<EmailTemplatesProps> = ({
  emails,
  leads = [],
  onAddEmail,
  onSendTest,
  onRefresh,
}) => {
  const [selectedEmail, setSelectedEmail] = useState<EmailTemplate | null>(emails[0] || null);
  const [previewLeadId, setPreviewLeadId] = useState<string>(leads[0]?.id || '');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [testEmailInput, setTestEmailInput] = useState('destinatario@exemplo.com.br');
  const [sendingTest, setSendingTest] = useState(false);
  const [broadcasting, setBroadcasting] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  // Form State
  const [formTitle, setFormTitle] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formBody, setFormBody] = useState('');
  const [formFromName, setFormFromName] = useState('');

  const selectedLead = leads.find((l) => l.id === previewLeadId) || leads[0];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formSubject) return;

    onAddEmail({
      title: formTitle,
      subject: formSubject,
      body_html: formBody || '<p>Olá {{primeiro_nome}}!</p>',
      from_name: formFromName || 'Equipe',
    });

    setFormTitle('');
    setFormSubject('');
    setFormBody('');
    setShowCreateModal(false);
  };

  const handleSendTest = async () => {
    if (!selectedEmail || !testEmailInput) return;
    setSendingTest(true);
    setNoticeMessage(null);
    try {
      await onSendTest(selectedEmail.id, testEmailInput);
      setNoticeMessage(`Email de teste enviado com sucesso para ${testEmailInput}`);
    } catch (e) {
      console.error(e);
    } finally {
      setSendingTest(false);
    }
  };

  const handleSimulateOpen = async () => {
    if (!selectedEmail || !selectedLead) return;
    try {
      await fetch(`http://localhost:4000/api/track/open/${selectedLead.id}/${selectedEmail.id}`);
      setNoticeMessage(`Abertura rastreada pelo Pixel! ${selectedLead.name} abriu o email (+15 pts de interesse).`);
      if (onRefresh) onRefresh();
    } catch (e) {
      console.error(e);
    }
  };

  const handleSimulateClick = async () => {
    if (!selectedEmail || !selectedLead) return;
    try {
      await fetch(`http://localhost:4000/api/track/click/${selectedLead.id}/${selectedEmail.id}?url=https://suaempresa.com.br/proposta`);
      setNoticeMessage(`Clique rastreado em link! ${selectedLead.name} clicou no link (+25 pts de interesse).`);
      if (onRefresh) onRefresh();
    } catch (e) {
      console.error(e);
    }
  };

  const handleBroadcast = async () => {
    if (!selectedEmail) return;
    setBroadcasting(true);
    setNoticeMessage(null);
    try {
      const res = await fetch(`http://localhost:4000/api/emails/${selectedEmail.id}/broadcast`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      setNoticeMessage(data.message || `Disparo em lote concluído para ${data.sentCount} leads!`);
      if (onRefresh) onRefresh();
    } catch (e) {
      console.error(e);
    } finally {
      setBroadcasting(false);
    }
  };

  // Helper para renderizar variáveis no preview
  const getRenderedContent = () => {
    if (!selectedEmail) return { subject: '', html: '' };
    const lead = selectedLead;
    const firstName = lead ? lead.name.split(' ')[0] : 'Cliente';

    const subject = selectedEmail.subject
      .replace(/\{\{nome\}\}/gi, lead ? lead.name : 'Cliente')
      .replace(/\{\{primeiro_nome\}\}/gi, firstName)
      .replace(/\{\{empresa\}\}/gi, lead?.company || 'sua empresa')
      .replace(/\{\{cargo\}\}/gi, lead?.job_title || 'profissional')
      .replace(/\{\{email\}\}/gi, lead?.email || '');

    const html = selectedEmail.body_html
      .replace(/\{\{nome\}\}/gi, lead ? lead.name : 'Cliente')
      .replace(/\{\{primeiro_nome\}\}/gi, firstName)
      .replace(/\{\{empresa\}\}/gi, lead?.company || 'sua empresa')
      .replace(/\{\{cargo\}\}/gi, lead?.job_title || 'profissional')
      .replace(/\{\{email\}\}/gi, lead?.email || '');

    return { subject, html };
  };

  const rendered = getRenderedContent();

  const insertTag = (tag: string) => {
    setFormBody((prev) => prev + tag);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Campanhas & Templates de Email</h2>
          <p className="text-xs text-slate-500">
            Renderizador dinâmico com tags, pixel invisível de abertura e links rastreáveis de cliques
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold flex items-center space-x-2 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Novo Template</span>
        </button>
      </div>

      {/* Main Grid: List on Left, Live Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Email Templates List */}
        <div className="space-y-3">
          {emails.map((em) => {
            const isSelected = selectedEmail?.id === em.id;
            const openRate = em.stats.sent > 0 ? ((em.stats.opened / em.stats.sent) * 100).toFixed(0) : '0';
            const clickRate = em.stats.sent > 0 ? ((em.stats.clicked / em.stats.sent) * 100).toFixed(0) : '0';

            return (
              <div
                key={em.id}
                onClick={() => {
                  setSelectedEmail(em);
                  setNoticeMessage(null);
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer shadow-sm ${
                  isSelected
                    ? 'bg-white border-brand-500 ring-2 ring-brand-500/20 shadow-md'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-800">{em.title}</h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    ID: {em.id}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1 line-clamp-1">{em.subject}</p>

                {/* Metrics Badges */}
                <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                  <div className="bg-slate-50 p-1.5 rounded-lg">
                    <p className="text-[10px] text-slate-400">Enviados</p>
                    <p className="text-xs font-bold text-slate-700">{em.stats.sent}</p>
                  </div>
                  <div className="bg-blue-50 p-1.5 rounded-lg text-blue-700">
                    <p className="text-[10px] text-blue-500">Aberturas</p>
                    <p className="text-xs font-bold">{em.stats.opened} ({openRate}%)</p>
                  </div>
                  <div className="bg-purple-50 p-1.5 rounded-lg text-purple-700">
                    <p className="text-[10px] text-purple-500">Cliques</p>
                    <p className="text-xs font-bold">{em.stats.clicked} ({clickRate}%)</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Live Email Preview, Personalization & Tracking Simulators */}
        <div className="lg:col-span-2 space-y-4">
          {selectedEmail ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
              {/* Top Controls: Lead Selector & Dispatch Form */}
              <div className="border-b border-slate-100 pb-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold text-slate-600 flex items-center">
                    <Users className="w-3.5 h-3.5 mr-1 text-slate-400" />
                    Preview como Lead:
                  </span>
                  <select
                    value={previewLeadId}
                    onChange={(e) => setPreviewLeadId(e.target.value)}
                    className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-700 font-semibold focus:outline-none"
                  >
                    {leads.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.name} ({l.company || 'Pessoa Física'})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Actions: Broadcast & Test Send */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleBroadcast}
                    disabled={broadcasting}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-2xs disabled:opacity-50"
                  >
                    <Users className="w-3.5 h-3.5 text-teal-400" />
                    <span>{broadcasting ? 'Disparando...' : 'Disparar Base (Broadcast)'}</span>
                  </button>
                  <button
                    onClick={handleSendTest}
                    disabled={sendingTest}
                    className="px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-xs disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{sendingTest ? 'Enviando...' : 'Testar Envio'}</span>
                  </button>
                </div>
              </div>

              {noticeMessage && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center space-x-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{noticeMessage}</span>
                </div>
              )}

              {/* Subject & Header Information */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-1.5">
                <p>
                  <b className="text-slate-600">Assunto Renderizado:</b>{' '}
                  <span className="font-semibold text-slate-900">{rendered.subject}</span>
                </p>
                <p>
                  <b className="text-slate-600">Remetente:</b> {selectedEmail.from_name} &lt;{selectedEmail.from_email}&gt;
                </p>
                <p>
                  <b className="text-slate-600">Destinatário:</b> {selectedLead?.name} &lt;{selectedLead?.email}&gt;
                </p>
              </div>

              {/* Rendered HTML Body Preview */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Visualização do Email Renderizado
                  </span>
                  <span className="text-[10px] text-teal-600 font-semibold bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    Pixel Invisível Injetado
                  </span>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl min-h-[220px] text-slate-800 text-sm leading-relaxed">
                  <div dangerouslySetInnerHTML={{ __html: rendered.html }} />
                </div>
              </div>

              {/* Tracking Simulators Interactive Bar */}
              <div className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="text-xs text-teal-900">
                  <p className="font-bold flex items-center">
                    <Sparkles className="w-3.5 h-3.5 mr-1 text-teal-600" />
                    Simulador de Interação do Lead
                  </p>
                  <p className="text-[11px] text-teal-700">
                    Teste o comportamento do lead para validar o gatilho da condição (CDEMA) no workflow.
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleSimulateOpen}
                    className="px-3 py-1.5 bg-white hover:bg-teal-100/60 border border-teal-300 text-teal-800 rounded-lg text-xs font-semibold shadow-2xs"
                  >
                    Simular Abertura (+15 pts)
                  </button>
                  <button
                    onClick={handleSimulateClick}
                    className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-semibold shadow-2xs"
                  >
                    Simular Clique (+25 pts)
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
              Selecione um template de email na lista ao lado para ver o preview.
            </div>
          )}
        </div>
      </div>

      {/* Modal: Create Template with Variable Tags */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl p-6 shadow-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Novo Template de Email</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Título do Template</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Email de Boas-Vindas Onboarding"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Assunto do Email</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Olá {{primeiro_nome}}, bem-vindo à {{empresa}}!"
                  value={formSubject}
                  onChange={(e) => setFormSubject(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Nome do Remetente</label>
                <input
                  type="text"
                  placeholder="Ex: Equipe de Atendimento"
                  value={formFromName}
                  onChange={(e) => setFormFromName(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                />
              </div>

              {/* Dynamic Tag Quick Inserters */}
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Inserir Tags Dinâmicas</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {['{{primeiro_nome}}', '{{nome}}', '{{empresa}}', '{{cargo}}', '{{email}}'].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => insertTag(tag)}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 hover:bg-brand-100 hover:text-brand-700 border border-slate-200 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={5}
                  value={formBody}
                  onChange={(e) => setFormBody(e.target.value)}
                  placeholder="<p>Olá {{primeiro_nome}}!</p><p>Como estão as metas da {{empresa}} neste mês?</p>"
                  className="w-full text-xs p-2.5 font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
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
                  className="px-4 py-2 bg-brand-600 text-white rounded-lg text-xs font-semibold shadow-xs"
                >
                  Salvar Template
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
