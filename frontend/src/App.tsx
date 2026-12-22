import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { WorkflowCanvas } from './components/WorkflowCanvas';
import { LeadsCRM } from './components/LeadsCRM';
import { EmailTemplates } from './components/EmailTemplates';
import { PipelineCRM } from './components/PipelineCRM';
import { TAB_LABELS } from './config/menu';
import {
  Workflow,
  Lead,
  EmailTemplate,
  Deal,
  WorkflowActionDef,
  DashboardMetrics,
} from './types';

const API_BASE = 'http://localhost:3000';

// Abas com tela real nesta base. As demais do menu lógico aprovado
// mostram aviso honesto de módulo em construção, sem tela vazia.
const IMPLEMENTED_TABS = new Set(['dashboard', 'workflows', 'leads', 'emails', 'pipeline']);

export function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [emails, setEmails] = useState<EmailTemplate[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [actions, setActions] = useState<WorkflowActionDef[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [wfRes, leadRes, emailRes, dealRes, actRes, metricRes] = await Promise.all([
        fetch(`${API_BASE}/api/workflows`).catch(() => null),
        fetch(`${API_BASE}/api/leads`).catch(() => null),
        fetch(`${API_BASE}/api/emails`).catch(() => null),
        fetch(`${API_BASE}/api/deals`).catch(() => null),
        fetch(`${API_BASE}/workflow-automation/api/actions`).catch(() => null),
        fetch(`${API_BASE}/api/analytics`).catch(() => null),
      ]);

      if (wfRes && wfRes.ok) setWorkflows(await wfRes.json());
      if (leadRes && leadRes.ok) setLeads(await leadRes.json());
      if (emailRes && emailRes.ok) setEmails(await emailRes.json());
      if (dealRes && dealRes.ok) setDeals(await dealRes.json());
      if (actRes && actRes.ok) setActions(await actRes.json());
      if (metricRes && metricRes.ok) setMetrics(await metricRes.json());
    } catch (e) {
      console.warn('Erro ao carregar do backend:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="flex flex-col h-screen w-screen bg-[#0b2535] text-[#0d2838] overflow-hidden select-none">
      <Navbar currentTab={currentTab} onRefresh={fetchData} />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

        <main className="flex-1 bg-white rounded-tl-2xl overflow-y-auto flex flex-col relative">
          {currentTab === 'dashboard' && <Dashboard metrics={metrics} onNavigate={setCurrentTab} />}
          {currentTab === 'workflows' && (
            <WorkflowCanvas
              workflows={workflows}
              actions={actions}
              onSaveWorkflow={fetchData}
            />
          )}
          {currentTab === 'leads' && <LeadsCRM initialLeads={leads} onUpdateLead={fetchData} />}
          {currentTab === 'emails' && <EmailTemplates emails={emails} onUpdateEmail={fetchData} />}
          {currentTab === 'pipeline' && <PipelineCRM initialDeals={deals} onUpdateDeal={fetchData} />}
          {!IMPLEMENTED_TABS.has(currentTab) && (
            <div className="p-8 max-w-2xl">
              <h1 className="text-2xl font-bold text-slate-800 break-words">
                {TAB_LABELS[currentTab] ?? currentTab}
              </h1>
              <p className="mt-3 text-slate-600">
                Módulo do menu lógico aprovado, ainda em construção nesta base.
                Nada aqui conta como pronto até a tela real ser conferida.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
