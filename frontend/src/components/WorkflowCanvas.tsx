import React, { useState } from 'react';
import {
  Workflow,
  WorkflowNode,
  WorkflowActionDef,
  Lead,
  EmailTemplate,
} from '../types';
import {
  Play,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  Mail,
  Clock,
  GitFork,
  Briefcase,
  Tag,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Sliders,
} from 'lucide-react';

interface WorkflowCanvasProps {
  workflow: Workflow | null;
  actions: WorkflowActionDef[];
  leads: Lead[];
  emails?: EmailTemplate[];
  onSaveWorkflow: (updated: Workflow) => void;
  onExecuteTest: (workflowId: string, leadId: string) => Promise<any>;
}

export const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({
  workflow,
  actions,
  leads,
  emails = [],
  onSaveWorkflow,
  onExecuteTest,
}) => {
  const [activeWorkflow, setActiveWorkflow] = useState<Workflow | null>(workflow);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [actionCategoryFilter, setActionCategoryFilter] = useState('ALL');
  const [searchAction, setSearchAction] = useState('');
  const [testLeadId, setTestLeadId] = useState<string>(leads[0]?.id || '');
  const [testRunning, setTestRunning] = useState(false);
  const [testLogs, setTestLogs] = useState<any[] | null>(null);
  const [traversedIds, setTraversedIds] = useState<string[]>([]);

  if (!activeWorkflow) {
    return (
      <div className="p-8 text-center text-slate-500">
        Nenhum fluxo selecionado.
      </div>
    );
  }

  const getNodeIcon = (type: string) => {
    if (type.startsWith('SDEMA') || type.startsWith('NTEMA')) return Mail;
    if (type.startsWith('WT') || type.startsWith('CDWTD')) return Clock;
    if (type.startsWith('CD')) return GitFork;
    if (type.startsWith('CRM') || type.startsWith('MKOPP')) return Briefcase;
    if (type.includes('TAG')) return Tag;
    return Sparkles;
  };

  const getNodeColor = (type: string, isTraversed: boolean) => {
    if (isTraversed) {
      return 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-500/30 text-emerald-900 shadow-md';
    }
    if (type.startsWith('SDEMA')) return 'bg-blue-50 border-blue-200 text-blue-700';
    if (type.startsWith('WTDEL')) return 'bg-amber-50 border-amber-200 text-amber-700';
    if (type.startsWith('CD')) return 'bg-purple-50 border-purple-200 text-purple-700';
    if (type.startsWith('CRMOP') || type.startsWith('CRM')) return 'bg-emerald-50 border-emerald-200 text-emerald-700';
    if (type.includes('TAG')) return 'bg-teal-50 border-teal-200 text-teal-700';
    return 'bg-slate-50 border-slate-200 text-slate-700';
  };

  const handleAddNode = (action: WorkflowActionDef) => {
    const newNode: WorkflowNode = {
      id: `node-${Date.now()}`,
      type: action.type,
      data: {
        title: action.description || action.type,
        ...((action.form?.fields || []).reduce((acc: any, f) => {
          acc[f.id] = '';
          return acc;
        }, {})),
      },
      position: { x: 300, y: 150 + activeWorkflow.nodes.length * 120 },
    };

    const lastNode = activeWorkflow.nodes[activeWorkflow.nodes.length - 1];
    const newRelations = { ...activeWorkflow.relations };
    if (lastNode) {
      if (!newRelations[lastNode.id]) newRelations[lastNode.id] = {};
      if (lastNode.type.startsWith('CD')) {
        // Se o nó anterior era condicional, liga no true por padrão se livre
        if (!newRelations[lastNode.id]['true']) {
          newRelations[lastNode.id]['true'] = newNode.id;
        } else {
          newRelations[lastNode.id]['false'] = newNode.id;
        }
      } else {
        newRelations[lastNode.id]['executed'] = newNode.id;
      }
    } else if (activeWorkflow.entrypoints[0]) {
      newRelations[activeWorkflow.entrypoints[0].id] = { executed: newNode.id };
    }

    const updated: Workflow = {
      ...activeWorkflow,
      nodes: [...activeWorkflow.nodes, newNode],
      relations: newRelations,
    };

    setActiveWorkflow(updated);
    onSaveWorkflow(updated);
    setShowAddModal(false);
  };

  const handleDeleteNode = (nodeId: string) => {
    const updatedNodes = activeWorkflow.nodes.filter((n) => n.id !== nodeId);
    const updatedRelations = { ...activeWorkflow.relations };
    delete updatedRelations[nodeId];

    Object.keys(updatedRelations).forEach((k) => {
      Object.keys(updatedRelations[k]).forEach((branch) => {
        if (updatedRelations[k][branch] === nodeId) {
          delete updatedRelations[k][branch];
        }
      });
    });

    const updated: Workflow = {
      ...activeWorkflow,
      nodes: updatedNodes,
      relations: updatedRelations,
    };
    setActiveWorkflow(updated);
    if (selectedNode?.id === nodeId) setSelectedNode(null);
    onSaveWorkflow(updated);
  };

  const handleRunTest = async () => {
    if (!testLeadId) return;
    setTestRunning(true);
    setTestLogs(null);
    setTraversedIds([]);
    try {
      const res = await onExecuteTest(activeWorkflow.id, testLeadId);
      if (res.pathTraversed) {
        setTraversedIds(res.pathTraversed.map((p: any) => p.nodeId));
      }
      if (res.lead?.activity_log) {
        setTestLogs(res.lead.activity_log.slice(0, 7));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setTestRunning(false);
    }
  };

  const updateNodeData = (key: string, value: any) => {
    if (!selectedNode) return;
    const updatedData = { ...selectedNode.data, [key]: value };
    const updatedNode = { ...selectedNode, data: updatedData };
    const updatedNodes = activeWorkflow.nodes.map((n) => (n.id === selectedNode.id ? updatedNode : n));
    const updatedWf = { ...activeWorkflow, nodes: updatedNodes };

    setActiveWorkflow(updatedWf);
    setSelectedNode(updatedNode);
    onSaveWorkflow(updatedWf);
  };

  const filteredActions = actions.filter((a) => {
    const matchesSearch =
      a.type.toLowerCase().includes(searchAction.toLowerCase()) ||
      (a.description && a.description.toLowerCase().includes(searchAction.toLowerCase()));

    if (!matchesSearch) return false;
    if (actionCategoryFilter === 'ALL') return true;
    if (actionCategoryFilter === 'EMAIL' && (a.type.startsWith('SDEMA') || a.type.startsWith('NTEMA') || a.type.startsWith('CDEMA')))
      return true;
    if (actionCategoryFilter === 'TIME' && (a.type.startsWith('WT') || a.type.startsWith('CDWTD'))) return true;
    if (actionCategoryFilter === 'CRM' && (a.type.startsWith('CRM') || a.type.startsWith('MKOPP') || a.type.startsWith('MKSAL')))
      return true;
    if (actionCategoryFilter === 'TAGS' && (a.type.includes('TAG') || a.type.startsWith('CGLST') || a.type.startsWith('SLOWN')))
      return true;
    return true;
  });

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-slate-100 select-none">
      {/* Top Workflow Control Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={activeWorkflow.name}
            onChange={(e) => {
              const updated = { ...activeWorkflow, name: e.target.value };
              setActiveWorkflow(updated);
              onSaveWorkflow(updated);
            }}
            className="text-lg font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-brand-500 focus:outline-none px-1"
          />
          <button
            onClick={() => {
              const newStatus = activeWorkflow.configurations.status === 'active' ? 'disabled' : 'active';
              const updated: Workflow = {
                ...activeWorkflow,
                configurations: { ...activeWorkflow.configurations, status: newStatus },
              };
              setActiveWorkflow(updated);
              onSaveWorkflow(updated);
            }}
            className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              activeWorkflow.configurations.status === 'active'
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                activeWorkflow.configurations.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
              }`}
            ></span>
            <span>{activeWorkflow.configurations.status === 'active' ? 'Fluxo Ativo' : 'Fluxo Pausado'}</span>
          </button>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar Ação (46 Blocos)</span>
          </button>

          {/* Test Runner with Lead */}
          <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <select
              value={testLeadId}
              onChange={(e) => setTestLeadId(e.target.value)}
              className="text-xs bg-white border border-slate-300 rounded px-2 py-1 text-slate-700 font-medium focus:outline-none"
            >
              {leads.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} ({l.lifecycle_stage} • {l.lead_scoring?.score || 50} pts)
                </option>
              ))}
            </select>
            <button
              onClick={handleRunTest}
              disabled={testRunning}
              className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded flex items-center space-x-1 disabled:opacity-50"
            >
              <Play className="w-3 h-3 text-teal-400" />
              <span>{testRunning ? 'Testando...' : 'Testar no Grafo'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Visual Graph View */}
        <div className="flex-1 overflow-y-auto p-10 flex flex-col items-center">
          {/* Entrypoint Card */}
          <div className="w-96 bg-gradient-to-r from-teal-500 to-brand-600 text-white p-4 rounded-xl shadow-md border border-teal-400/40 relative">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-100">Gatilho de Entrada</span>
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full font-medium">FORM_CONVERSION</span>
            </div>
            <h4 className="text-sm font-semibold mt-1">Formulário de Demonstração / Onboarding</h4>
            <p className="text-xs text-teal-100 mt-0.5">Disparado pela API pública /api/conversions</p>
          </div>

          {/* Connector Line */}
          <div className="w-0.5 h-8 bg-slate-300"></div>

          {/* Flow Nodes List */}
          {activeWorkflow.nodes.map((node, idx) => {
            const Icon = getNodeIcon(node.type);
            const isTraversed = traversedIds.includes(node.id);
            const colorClass = getNodeColor(node.type, isTraversed);
            const isBranching = node.type.startsWith('CD');
            const isSelected = selectedNode?.id === node.id;

            return (
              <React.Fragment key={node.id}>
                {/* Node Card */}
                <div
                  onClick={() => setSelectedNode(node)}
                  className={`w-96 p-4 rounded-xl border transition-all cursor-pointer relative ${colorClass} ${
                    isSelected ? 'ring-2 ring-brand-500 shadow-md' : 'hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 rounded-lg bg-white/70 shadow-2xs">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/80">
                        {node.type}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1">
                      {isTraversed && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white animate-pulse">
                          ✓ Executado
                        </span>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteNode(node.id);
                        }}
                        className="text-slate-400 hover:text-red-600 p-1 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h4 className="text-sm font-semibold text-slate-800 mt-2">
                    {node.data.title || node.type}
                  </h4>

                  {/* Branching Indicators */}
                  {isBranching ? (
                    <div className="mt-3 pt-2 border-t border-purple-200/60 flex items-center justify-between text-xs font-semibold">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        ✓ Ramo SIM (True)
                      </span>
                      <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800">
                        ✗ Ramo NÃO (False)
                      </span>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 mt-1">Caminho linear executado</p>
                  )}
                </div>

                {/* Connector to next node */}
                {idx < activeWorkflow.nodes.length - 1 && (
                  <div className="w-0.5 h-8 bg-slate-300"></div>
                )}
              </React.Fragment>
            );
          })}

          {/* Plus button at bottom */}
          <div className="w-0.5 h-8 bg-slate-300"></div>
          <button
            onClick={() => setShowAddModal(true)}
            className="w-10 h-10 rounded-full bg-white border border-slate-300 text-slate-600 hover:bg-brand-50 hover:text-brand-600 hover:border-brand-300 flex items-center justify-center shadow-sm transition-all"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Right Drawer: Specific Node Form Config or Test Logs */}
        <div className="w-80 bg-white border-l border-slate-200 p-6 flex flex-col justify-between overflow-y-auto">
          {testLogs ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-slate-800 flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-1.5" />
                  Rastro da Execução
                </h4>
                <button
                  onClick={() => setTestLogs(null)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  Fechar
                </button>
              </div>

              <div className="space-y-2">
                {testLogs.map((log) => (
                  <div key={log.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <p className="font-medium text-slate-800">{log.action}</p>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {new Date(log.timestamp).toLocaleTimeString('pt-BR')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : selectedNode ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h4 className="font-bold text-sm text-slate-800 flex items-center">
                  <Sliders className="w-4 h-4 text-brand-600 mr-1.5" />
                  Configurar Ação
                </h4>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-100 font-mono text-slate-600">
                  {selectedNode.type}
                </span>
              </div>

              <div className="space-y-3">
                {/* Common Title */}
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Título do Bloco</label>
                  <input
                    type="text"
                    value={selectedNode.data.title || ''}
                    onChange={(e) => updateNodeData('title', e.target.value)}
                    className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500"
                  />
                </div>

                {/* SDEMA: Template Selector */}
                {selectedNode.type === 'SDEMA' && (
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Template de Email</label>
                    <select
                      value={selectedNode.data.email_data_id || ''}
                      onChange={(e) => updateNodeData('email_data_id', e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                    >
                      <option value="">Selecione um email...</option>
                      {emails.map((em) => (
                        <option key={em.id} value={em.id}>
                          {em.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* WTDEL: Delay inputs */}
                {selectedNode.type === 'WTDEL' && (
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-600 block">Tempo de Espera</label>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <span className="text-[10px] text-slate-400">Dias</span>
                        <input
                          type="number"
                          value={selectedNode.data.days || 0}
                          onChange={(e) => updateNodeData('days', Number(e.target.value))}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400">Horas</span>
                        <input
                          type="number"
                          value={selectedNode.data.hours || 0}
                          onChange={(e) => updateNodeData('hours', Number(e.target.value))}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400">Minutos</span>
                        <input
                          type="number"
                          value={selectedNode.data.minutes || 0}
                          onChange={(e) => updateNodeData('minutes', Number(e.target.value))}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* CDEMA: Email Action Branching */}
                {selectedNode.type === 'CDEMA' && (
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Ação a Validar</label>
                    <select
                      value={selectedNode.data.event_type || 'opened'}
                      onChange={(e) => updateNodeData('event_type', e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                    >
                      <option value="opened">Lead abriu o email anterior</option>
                      <option value="clicked">Lead clicou em link do email anterior</option>
                    </select>
                  </div>
                )}

                {/* CDSEG: Segmentation / Tag Branching */}
                {selectedNode.type === 'CDSEG' && (
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Tag ou Critério</label>
                    <input
                      type="text"
                      placeholder="Ex: tomador-decisao ou inbound-2026"
                      value={selectedNode.data.segmentation_list_id || ''}
                      onChange={(e) => updateNodeData('segmentation_list_id', e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg"
                    />
                  </div>
                )}

                {/* CRMOP: Create Deal in CRM */}
                {selectedNode.type === 'CRMOP' && (
                  <div className="space-y-2">
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">Etapa no Funil</label>
                      <select
                        value={selectedNode.data.step || 'qualification'}
                        onChange={(e) => updateNodeData('step', e.target.value)}
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="prospecting">Prospecção</option>
                        <option value="qualification">Qualificação</option>
                        <option value="proposal">Proposta Comercial</option>
                        <option value="negotiation">Negociação</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">Valor Estimado (R$)</label>
                      <input
                        type="number"
                        value={selectedNode.data.value || 10000}
                        onChange={(e) => updateNodeData('value', Number(e.target.value))}
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>
                )}

                {/* ADTAG: Tag name */}
                {selectedNode.type === 'ADTAG' && (
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Nome da Tag</label>
                    <input
                      type="text"
                      placeholder="Ex: interessado-plano-pro"
                      value={selectedNode.data.tag_name || ''}
                      onChange={(e) => updateNodeData('tag_name', e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg"
                    />
                  </div>
                )}

                {/* CGLST: Change Stage */}
                {selectedNode.type === 'CGLST' && (
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Novo Estágio</label>
                    <select
                      value={selectedNode.data.lifecycle_stage || 'Qualificado'}
                      onChange={(e) => updateNodeData('lifecycle_stage', e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                    >
                      <option value="Lead">Lead</option>
                      <option value="Qualificado">Qualificado</option>
                      <option value="Oportunidade">Oportunidade</option>
                      <option value="Cliente">Cliente</option>
                    </select>
                  </div>
                )}

                {/* SDPWH: Webhook */}
                {selectedNode.type === 'SDPWH' && (
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">URL do Webhook (POST)</label>
                    <input
                      type="url"
                      placeholder="https://api.externa.com/webhook"
                      value={selectedNode.data.url || ''}
                      onChange={(e) => updateNodeData('url', e.target.value)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center text-slate-400 py-10 space-y-2">
              <HelpCircle className="w-8 h-8 mx-auto text-slate-300" />
              <p className="text-xs">Clique em qualquer nó do fluxo para ver ou editar suas configurações.</p>
            </div>
          )}

          <div className="pt-4 border-t text-[11px] text-slate-400">
            Engine: {activeWorkflow.configurations.workflow_type}
          </div>
        </div>
      </div>

      {/* Modal: Add Node from 46 Actions Matrix */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl border border-slate-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Catálogo de Ações de Automação</h3>
                <p className="text-xs text-slate-500">
                  Selecione entre os 46 blocos mapeados da especificação de workflows
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-semibold"
              >
                ✕
              </button>
            </div>

            {/* Filter Pills */}
            <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex flex-wrap gap-2">
              {[
                { id: 'ALL', label: 'Todas as Ações (46)' },
                { id: 'EMAIL', label: 'Email & Mensagens' },
                { id: 'TIME', label: 'Esperas & Datas' },
                { id: 'CRM', label: 'CRM & Oportunidades' },
                { id: 'TAGS', label: 'Tags & Donos' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setActionCategoryFilter(pill.id)}
                  className={`text-xs px-3 py-1 rounded-full font-medium transition-all ${
                    actionCategoryFilter === pill.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Action Grid */}
            <div className="p-6 overflow-y-auto space-y-2 flex-1">
              {filteredActions.map((act) => {
                const Icon = getNodeIcon(act.type);
                return (
                  <div
                    key={act.type}
                    onClick={() => handleAddNode(act)}
                    className="p-3 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50/40 cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-brand-100 group-hover:text-brand-600 flex items-center justify-center text-slate-600 transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="text-sm font-semibold text-slate-800 group-hover:text-brand-700">
                            {act.description || act.type}
                          </h4>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                            {act.type}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          Saídas: {act.paths.join(', ')}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      Inserir →
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
