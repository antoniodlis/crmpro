import re

def main():
    with open('C:\\Datafishing\\standalone_crm.html', 'r', encoding='utf-8') as f:
        c = f.read()

    # 1. Add new state variables for Contatos
    new_states = """
      // Estados Avançados do Módulo de Contatos (RD Station 1:1)
      const [leadsTab, setLeadsTab] = useState('leads'); // 'leads', 'empresas', 'importacoes', 'exportacoes'
      const [selectedSegmentFilter, setSelectedSegmentFilter] = useState('todas');
      const [selectedTagFilter, setSelectedTagFilter] = useState('todas');
      const [selectedLeadScoringFilter, setSelectedLeadScoringFilter] = useState('todos');
      const [selectedLeadIds, setSelectedLeadIds] = useState([]);
      const [bulkActionsOpen, setBulkActionsOpen] = useState(false);

      const [empresas, setEmpresas] = useState([
        { id: 'emp-1', name: 'Sincomércio Guarulhos', sector: 'Serviços Sindicais', size: '51-200', phone: '(11) 2475-7575', website: 'https://sincomercioguarulhos.com.br', leadsCount: 44001, address: 'Rua Caraguatatuba, 17 - Centro, Guarulhos - SP' },
        { id: 'emp-2', name: 'BMP Utilidades Domésticas S/A', sector: 'Varejo e Comércio', size: '201-1000', phone: '(11) 2440-1000', website: 'https://bmputilidades.com.br', leadsCount: 42, address: 'Av. Monteiro Lobato, 1200 - Guarulhos - SP' },
        { id: 'emp-3', name: 'Contabilidade Botelho & Associados', sector: 'Jurídico e Contábil', size: '26-50', phone: '(11) 2468-3000', website: 'https://botelhocontabil.com.br', leadsCount: 18, address: 'Rua Capitão Gabriel, 350 - Centro - Guarulhos - SP' },
        { id: 'emp-4', name: 'Controller Administradora de Condomínios Ltda', sector: 'Imóveis e Construção', size: '51-200', phone: '(11) 2414-5500', website: 'https://controllercondominios.com.br', leadsCount: 29, address: 'Rua Felício Marcondes, 412 - Guarulhos - SP' },
        { id: 'emp-5', name: 'Guarulhos Logística e Cargas Ltda', sector: 'Transporte e Logística', size: '201-1000', phone: '(11) 2423-8800', website: 'https://guarulhoslog.com.br', leadsCount: 65, address: 'Rodovia Presidente Dutra, km 220 - Guarulhos - SP' },
        { id: 'emp-6', name: 'Ramos Indústria de Alimentos', sector: 'Indústria Geral', size: '500+', phone: '(11) 2431-9000', website: 'https://industriaramos.com.br', leadsCount: 14, address: 'Cumbica - Guarulhos - SP' },
        { id: 'emp-7', name: 'Duarte Engenharia & Segurança do Trabalho', sector: 'Consultoria', size: '11-25', phone: '(11) 2455-4040', website: 'https://segurancaduarte.com.br', leadsCount: 8, address: 'Vila Augusta - Guarulhos - SP' }
      ]);
      const [empresaSearch, setEmpresaSearch] = useState('');
      const [newEmpresaForm, setNewEmpresaForm] = useState({
        name: '', email: '', phone: '', website: '', sector: 'Varejo e Comércio', size: '11-25', address: ''
      });

      const [importHistory, setImportHistory] = useState([
        { id: 'imp-1', name: 'Importacao_Associados_Comercio_Varejo_2026.csv', date: '16/11/2026 18:30 (GMT-03:00)', user: 'comunicacao@sincomercioguarulhos.com.br', tag: 'associados_comercio_2026', updated: 320, invalid: 4, added: 1250, status: 'IMPORTADA' },
        { id: 'imp-2', name: 'Participantes_2_Encontro_Contadores.xlsx', date: '12/11/2026 14:15 (GMT-03:00)', user: 'suporte@sincomercioguarulhos.com.br', tag: 'encontro_contabilidade_2026', updated: 140, invalid: 1, added: 410, status: 'IMPORTADA' },
        { id: 'imp-3', name: 'Mailing_Empresas_Seguranca_NR1.csv', date: '05/10/2026 10:20 (GMT-03:00)', user: 'comunicacao@sincomercioguarulhos.com.br', tag: 'mailing_nr1_empresas', updated: 85, invalid: 12, added: 890, status: 'IMPORTADA' }
      ]);

      const [exportHistory, setExportHistory] = useState([
        { id: 'exp-1', name: 'Exportação - Base Geral de Leads Ativos', origin: 'Base de Leads', date: '17/11/2026 15:45 (GMT-03:00)', user: 'comunicacao@sincomercioguarulhos.com.br', recipient: 'diretoria@sincomercioguarulhos.com.br', count: 44001, fieldsCount: 24, status: 'Concluída' },
        { id: 'exp-2', name: 'Exportação - Segmentação Oportunidades Quentes', origin: 'Segmentações', date: '15/11/2026 09:12 (GMT-03:00)', user: 'suporte@sincomercioguarulhos.com.br', recipient: 'comercial@sincomercioguarulhos.com.br', count: 2150, fieldsCount: 16, status: 'Concluída' },
        { id: 'exp-3', name: 'Exportação - Inscritos Encontro de Contabilidade', origin: 'Landing Pages', date: '14/11/2026 17:30 (GMT-03:00)', user: 'comunicacao@sincomercioguarulhos.com.br', recipient: 'eventos@sincomercioguarulhos.com.br', count: 59, fieldsCount: 12, status: 'Concluída' }
      ]);
"""

    idx_lead_state = c.find("const [leadsSearch, setLeadsSearch] = useState('');")
    if idx_lead_state != -1:
        c = c[:idx_lead_state] + new_states + "\n      " + c[idx_lead_state:]
        print("Added new Contatos state variables!")

    # 2. Replace currentRoute === 'leads' block
    idx_start_leads = c.find("currentRoute === 'leads' && (")
    idx_end_leads = c.find("currentRoute === 'lead-detail' && (", idx_start_leads)
    idx_prev_div = c.rfind("</div>\n              )}", idx_start_leads, idx_end_leads)
    if idx_prev_div != -1:
        cut_end = idx_prev_div + len("</div>\n              )}")
    else:
        cut_end = idx_end_leads

    new_leads_block = """currentRoute === 'leads' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  {/* Cabeçalho Oficial 1:1 com RD Station */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div className="flex items-center space-x-3">
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Base de Leads</h1>
                      <span className="bg-sky-50 text-[#008299] border border-sky-200 font-extrabold text-xs px-2.5 py-1 rounded-full">
                        {leadsCount.toLocaleString('pt-BR')} Leads
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={handleExportCSV}
                        className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold px-4 py-2 rounded-lg text-xs transition flex items-center space-x-2 shadow-2xs cursor-pointer"
                        title="Exportar base completa para planilha CSV"
                      >
                        <span>📥</span>
                        <span>Exportar CSV</span>
                      </button>
                      <button
                        onClick={() => setModalOpen('new-lead')}
                        className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-5 py-2 rounded-lg text-xs transition flex items-center space-x-2 shadow-sm cursor-pointer"
                        title="Adicionar novo lead manualmente (/leads/novo)"
                      >
                        <span className="text-sm font-black">+</span>
                        <span>Inserir Lead</span>
                      </button>
                    </div>
                  </div>

                  {/* 4 Abas Superiores Oficiais do RD Station */}
                  <div className="border-b border-slate-200 flex items-center space-x-8 text-xs font-bold text-slate-500">
                    <button
                      onClick={() => setLeadsTab('leads')}
                      className={`pb-3 transition flex items-center space-x-2 cursor-pointer ${
                        leadsTab === 'leads'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>👥 Leads</span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">
                        {leads.length}
                      </span>
                    </button>

                    <button
                      onClick={() => setLeadsTab('empresas')}
                      className={`pb-3 transition flex items-center space-x-2 cursor-pointer ${
                        leadsTab === 'empresas'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>🏢 Empresas</span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">
                        {empresas.length}
                      </span>
                    </button>

                    <button
                      onClick={() => setLeadsTab('importacoes')}
                      className={`pb-3 transition flex items-center space-x-2 cursor-pointer ${
                        leadsTab === 'importacoes'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>📥 Importações</span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">
                        {importHistory.length}
                      </span>
                    </button>

                    <button
                      onClick={() => setLeadsTab('exportacoes')}
                      className={`pb-3 transition flex items-center space-x-2 cursor-pointer ${
                        leadsTab === 'exportacoes'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>📤 Exportações</span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">
                        {exportHistory.length}
                      </span>
                    </button>
                  </div>

                  {/* ======================================================== */}
                  {/* ABA 1: LISTAGEM DE LEADS COM FILTROS AVANÇADOS E TABELA */}
                  {/* ======================================================== */}
                  {leadsTab === 'leads' && (
                    <div className="space-y-4">
                      {/* Barra de Filtros Oficiais */}
                      <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-2xs space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                          {/* Campo de Busca */}
                          <div className="relative">
                            <input
                              type="text"
                              placeholder="Buscar por nome, e-mail ou empresa..."
                              value={leadsSearch}
                              onChange={(e) => setLeadsSearch(e.target.value)}
                              className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#00A4B8]"
                            />
                            <span className="absolute left-2.5 top-2.5 text-slate-400">🔍</span>
                          </div>

                          {/* Filtro de Segmentações */}
                          <div>
                            <select
                              value={selectedSegmentFilter}
                              onChange={(e) => setSelectedSegmentFilter(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs text-slate-700 font-medium focus:outline-none focus:border-[#00A4B8]"
                            >
                              <option value="todas">Segmentações (Todas)</option>
                              {segmentations.map(s => (
                                <option key={s.id} value={s.title}>{s.title}</option>
                              ))}
                            </select>
                          </div>

                          {/* Filtro de Lead Scoring */}
                          <div>
                            <select
                              value={selectedLeadScoringFilter}
                              onChange={(e) => setSelectedLeadScoringFilter(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs text-slate-700 font-medium focus:outline-none focus:border-[#00A4B8]"
                            >
                              <option value="todos">Lead Scoring (Todos os Perfis)</option>
                              <option value="A">Perfil A (Excelente)</option>
                              <option value="B">Perfil B (Bom)</option>
                              <option value="C">Perfil C (Médio)</option>
                              <option value="D">Perfil D (Baixo)</option>
                            </select>
                          </div>

                          {/* Ordenação */}
                          <div>
                            <select
                              value={leadsSort}
                              onChange={(e) => setLeadsSort(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs text-slate-700 font-bold focus:outline-none focus:border-[#00A4B8]"
                            >
                              <option value="recentes">Data da última conversão (Recentes)</option>
                              <option value="score">Maior Lead Scoring</option>
                              <option value="nome">Ordem Alfabética (A-Z)</option>
                            </select>
                          </div>
                        </div>

                        {/* Barra de Ações em Lote */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                          <div className="flex items-center space-x-2 text-slate-600">
                            <span className="font-semibold">
                              {selectedLeadIds.length > 0
                                ? `${selectedLeadIds.length} lead(s) selecionado(s)`
                                : `Exibindo ${leads.length} contatos qualificados`}
                            </span>
                            {selectedLeadIds.length > 0 && (
                              <button
                                onClick={() => setSelectedLeadIds([])}
                                className="text-red-600 hover:underline font-bold ml-2 cursor-pointer"
                              >
                                Limpar seleção
                              </button>
                            )}
                          </div>

                          <div className="relative">
                            <button
                              onClick={() => setBulkActionsOpen(!bulkActionsOpen)}
                              className="px-3 py-1.5 border border-slate-300 hover:bg-slate-50 rounded-lg font-bold text-slate-700 flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                            >
                              <span>Ações em lote</span>
                              <span>▾</span>
                            </button>

                            {bulkActionsOpen && (
                              <div className="absolute right-0 top-9 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-30 py-1.5 text-xs font-semibold animate-fadeIn">
                                <button
                                  onClick={() => {
                                    setBulkActionsOpen(false);
                                    if (selectedLeadIds.length === 0) {
                                      showToast('Selecione ao menos um lead para marcar oportunidade.');
                                      return;
                                    }
                                    setLeads(leads.map(l => selectedLeadIds.includes(l.id) ? { ...l, stage: 'Oportunidade' } : l));
                                    showToast(`${selectedLeadIds.length} lead(s) marcado(s) como Oportunidade!`);
                                    setSelectedLeadIds([]);
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2 text-amber-600"
                                >
                                  <span>★</span>
                                  <span>Marcar como oportunidade</span>
                                </button>
                                <button
                                  onClick={() => {
                                    setBulkActionsOpen(false);
                                    handleExportCSV();
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2 text-slate-700"
                                >
                                  <span>📥</span>
                                  <span>Exportar selecionados</span>
                                </button>
                                <button
                                  onClick={() => {
                                    setBulkActionsOpen(false);
                                    showToast('Tag "campanha_novembro_2026" adicionada aos leads!');
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2 text-slate-700"
                                >
                                  <span>🏷</span>
                                  <span>Adicionar tag</span>
                                </button>
                                <div className="border-t border-slate-100 my-1"></div>
                                <button
                                  onClick={() => {
                                    setBulkActionsOpen(false);
                                    if (selectedLeadIds.length === 0) {
                                      showToast('Selecione leads para excluir.');
                                      return;
                                    }
                                    if (confirm(`Deseja excluir ${selectedLeadIds.length} lead(s) selecionado(s)?`)) {
                                      setLeads(leads.filter(l => !selectedLeadIds.includes(l.id)));
                                      showToast(`${selectedLeadIds.length} lead(s) excluído(s).`);
                                      setSelectedLeadIds([]);
                                    }
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 flex items-center space-x-2"
                                >
                                  <span>🗑</span>
                                  <span>Excluir leads selecionados</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Tabela Oficial de Leads (1:1 com RD Station) */}
                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-3.5 px-4 w-10 text-center">
                                <input
                                  type="checkbox"
                                  checked={selectedLeadIds.length === leads.length && leads.length > 0}
                                  onChange={(e) => {
                                    if (e.target.checked) setSelectedLeadIds(leads.map(l => l.id));
                                    else setSelectedLeadIds([]);
                                  }}
                                  className="rounded text-[#00A4B8] cursor-pointer"
                                />
                              </th>
                              <th className="py-3.5 px-4 w-10 text-center">Opt</th>
                              <th className="py-3.5 px-4">Nome do Lead</th>
                              <th className="py-3.5 px-4">Email</th>
                              <th className="py-3.5 px-4">Cargo / Empresa</th>
                              <th className="py-3.5 px-4 text-center">Lead Scoring</th>
                              <th className="py-3.5 px-4 text-right">Última Conversão</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {leads
                              .filter(l => {
                                const q = leadsSearch.toLowerCase();
                                return l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q) || (l.company && l.company.toLowerCase().includes(q));
                              })
                              .filter(l => selectedLeadScoringFilter === 'todos' || l.profile === selectedLeadScoringFilter)
                              .map((lead) => (
                                <tr key={lead.id} className="hover:bg-slate-50/80 transition">
                                  {/* Checkbox de Seleção */}
                                  <td className="py-3.5 px-4 text-center">
                                    <input
                                      type="checkbox"
                                      checked={selectedLeadIds.includes(lead.id)}
                                      onChange={(e) => {
                                        if (e.target.checked) setSelectedLeadIds([...selectedLeadIds, lead.id]);
                                        else setSelectedLeadIds(selectedLeadIds.filter(id => id !== lead.id));
                                      }}
                                      className="rounded text-[#00A4B8] cursor-pointer"
                                    />
                                  </td>

                                  {/* Estrela de Oportunidade */}
                                  <td className="py-3.5 px-4 text-center">
                                    <button
                                      onClick={() => {
                                        const newStage = lead.stage === 'Oportunidade' ? 'Lead' : 'Oportunidade';
                                        setLeads(leads.map(l => l.id === lead.id ? { ...l, stage: newStage } : l));
                                        showToast(`Lead ${lead.name} ${newStage === 'Oportunidade' ? 'marcado como Oportunidade ★' : 'desmarcado como oportunidade'}.`);
                                      }}
                                      className={`text-lg leading-none cursor-pointer transition ${
                                        lead.stage === 'Oportunidade'
                                          ? 'text-amber-400 hover:scale-110'
                                          : 'text-slate-300 hover:text-amber-300'
                                      }`}
                                      title={lead.stage === 'Oportunidade' ? 'Oportunidade ativa (clique para desmarcar)' : 'Marcar como oportunidade'}
                                    >
                                      ★
                                    </button>
                                  </td>

                                  {/* Nome com link para ficha do lead */}
                                  <td className="py-3.5 px-4 font-bold text-[#0077b6]">
                                    <button
                                      onClick={() => {
                                        setSelectedLeadId(lead.id);
                                        navigateTo('lead-detail');
                                      }}
                                      className="hover:underline text-left cursor-pointer text-xs font-bold"
                                    >
                                      {lead.name}
                                    </button>
                                  </td>

                                  {/* Email */}
                                  <td className="py-3.5 px-4 text-slate-600 font-mono text-[11px]">
                                    {lead.email}
                                  </td>

                                  {/* Cargo e Empresa */}
                                  <td className="py-3.5 px-4 text-slate-700">
                                    <div className="font-semibold">{lead.company}</div>
                                    <div className="text-[10px] text-slate-400">{lead.jobTitle}</div>
                                  </td>

                                  {/* Lead Scoring (Perfil Letra + Estrelas de Interesse) */}
                                  <td className="py-3.5 px-4 text-center whitespace-nowrap">
                                    <div className="inline-flex items-center space-x-1.5 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-full">
                                      <span className={`w-4 h-4 rounded-full text-white text-[9px] font-black flex items-center justify-center ${
                                        lead.profile === 'A' ? 'bg-emerald-600' :
                                        lead.profile === 'B' ? 'bg-sky-600' :
                                        lead.profile === 'C' ? 'bg-amber-500' : 'bg-slate-400'
                                      }`}>
                                        {lead.profile || 'B'}
                                      </span>
                                      <span className="text-amber-400 text-xs font-bold">
                                        {'★'.repeat(Math.min(5, Math.max(1, Math.round((lead.score || 50) / 20))))}
                                      </span>
                                      <span className="text-[10px] text-slate-500 font-bold">
                                        {lead.score || 0} pts
                                      </span>
                                    </div>
                                  </td>

                                  {/* Data da Última Conversão */}
                                  <td className="py-3.5 px-4 text-right text-slate-500 font-medium whitespace-nowrap">
                                    {lead.lastConversion || '16/11/2026 14:00'}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* ABA 2: EMPRESAS CADASTRADAS (/empresas 1:1) */}
                  {/* ======================================================== */}
                  {leadsTab === 'empresas' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="relative max-w-md w-full text-xs">
                          <input
                            type="text"
                            placeholder="Buscar por nome da empresa ou setor..."
                            value={empresaSearch}
                            onChange={(e) => setEmpresaSearch(e.target.value)}
                            className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#00A4B8]"
                          />
                          <span className="absolute left-2.5 top-2.5 text-slate-400">🔍</span>
                        </div>
                        <button
                          onClick={() => setModalOpen('new-empresa')}
                          className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-4 py-2 rounded-lg text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
                        >
                          <span>+</span>
                          <span>Nova Empresa</span>
                        </button>
                      </div>

                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-3.5 px-5">Nome da Empresa</th>
                              <th className="py-3.5 px-4">Setor</th>
                              <th className="py-3.5 px-4">Tamanho</th>
                              <th className="py-3.5 px-4">Telefone</th>
                              <th className="py-3.5 px-4 text-center">Leads Vinculados</th>
                              <th className="py-3.5 px-5 text-right">Ações</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {empresas
                              .filter(e => e.name.toLowerCase().includes(empresaSearch.toLowerCase()) || e.sector.toLowerCase().includes(empresaSearch.toLowerCase()))
                              .map((emp) => (
                                <tr key={emp.id} className="hover:bg-slate-50/80 transition">
                                  <td className="py-3.5 px-5 font-bold text-[#0077b6]">
                                    <div className="text-xs">{emp.name}</div>
                                    <div className="text-[10px] text-slate-400 font-mono">{emp.website}</div>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-semibold">
                                      {emp.sector}
                                    </span>
                                  </td>
                                  <td className="py-3.5 px-4 text-slate-600 font-medium">
                                    {emp.size} colaboradores
                                  </td>
                                  <td className="py-3.5 px-4 text-slate-600 font-mono text-[11px]">
                                    {emp.phone}
                                  </td>
                                  <td className="py-3.5 px-4 text-center font-bold text-slate-800">
                                    {emp.leadsCount.toLocaleString('pt-BR')}
                                  </td>
                                  <td className="py-3.5 px-5 text-right">
                                    <button
                                      onClick={() => {
                                        setLeadsSearch(emp.name);
                                        setLeadsTab('leads');
                                        showToast(`Filtrando leads de ${emp.name}`);
                                      }}
                                      className="px-3 py-1 bg-white hover:bg-sky-50 border border-slate-200 text-[#0077b6] font-bold rounded text-xs transition cursor-pointer"
                                    >
                                      Ver Contatos
                                    </button>
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* ABA 3: HISTÓRICO DE IMPORTAÇÕES (/contact_imports 1:1) */}
                  {/* ======================================================== */}
                  {leadsTab === 'importacoes' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-extrabold text-sm text-[#1F2D30]">Histórico de Importações de Contatos</h3>
                          <p className="text-[11px] text-slate-500">Planilhas processadas e contatos sincronizados com a base.</p>
                        </div>
                        <button
                          onClick={() => { setImportStep(1); setModalOpen('import-leads'); }}
                          className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-4 py-2 rounded-lg text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
                        >
                          <span>+</span>
                          <span>Importar Leads</span>
                        </button>
                      </div>

                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-3.5 px-5">Arquivo / Nome</th>
                              <th className="py-3.5 px-4">Enviado por</th>
                              <th className="py-3.5 px-4">Tag Atribuída</th>
                              <th className="py-3.5 px-4 text-center">Atualizados</th>
                              <th className="py-3.5 px-4 text-center">Novos Leads</th>
                              <th className="py-3.5 px-4 text-center">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {importHistory.map((imp) => (
                              <tr key={imp.id} className="hover:bg-slate-50/80 transition">
                                <td className="py-3.5 px-5 font-bold text-slate-800">
                                  <div className="flex items-center space-x-2">
                                    <span>📄</span>
                                    <span>{imp.name}</span>
                                  </div>
                                </td>
                                <td className="py-3.5 px-4 text-slate-600">
                                  <div>{imp.user}</div>
                                  <div className="text-[10px] text-slate-400">{imp.date}</div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className="bg-sky-50 text-[#008299] border border-sky-200 px-2 py-0.5 rounded text-[11px] font-semibold">
                                    {imp.tag}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-center text-slate-700 font-semibold">
                                  {imp.updated}
                                </td>
                                <td className="py-3.5 px-4 text-center font-bold text-emerald-700">
                                  +{imp.added}
                                </td>
                                <td className="py-3.5 px-4 text-center">
                                  <span className="bg-[#E1F7EC] text-[#0E8A4C] border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                                    {imp.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* ABA 4: HISTÓRICO DE EXPORTAÇÕES (/leads/exportacoes 1:1) */}
                  {/* ======================================================== */}
                  {leadsTab === 'exportacoes' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-extrabold text-sm text-[#1F2D30]">Histórico de Exportações de Leads</h3>
                          <p className="text-[11px] text-slate-500">Arquivos CSV solicitados e links gerados para download.</p>
                        </div>
                        <button
                          onClick={() => setModalOpen('export-leads')}
                          className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-4 py-2 rounded-lg text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
                        >
                          <span>+</span>
                          <span>Nova Exportação</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {exportHistory.map((exp) => (
                          <div key={exp.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
                            <div className="flex items-start justify-between">
                              <span className="bg-sky-50 text-[#008299] font-bold text-[10px] px-2 py-0.5 rounded uppercase">
                                {exp.origin}
                              </span>
                              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                {exp.status}
                              </span>
                            </div>
                            <h4 className="font-bold text-xs text-[#1F2D30]">{exp.name}</h4>
                            <div className="text-[11px] text-slate-500 space-y-1">
                              <div>📅 {exp.date}</div>
                              <div>👤 {exp.user}</div>
                              <div>📊 {exp.count.toLocaleString('pt-BR')} leads exportados ({exp.fieldsCount} colunas)</div>
                            </div>
                            <button
                              onClick={() => {
                                handleExportCSV();
                                showToast(`Download da exportação "${exp.name}" iniciado!`);
                              }}
                              className="w-full mt-2 py-1.5 bg-slate-50 hover:bg-sky-50 border border-slate-200 text-[#008299] font-bold rounded-lg text-xs transition flex items-center justify-center space-x-1.5 cursor-pointer"
                            >
                              <span>📥</span>
                              <span>Baixar CSV</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )"""

    c = c[:idx_start_leads] + new_leads_block + "\n\n              " + c[cut_end:]
    print("Replaced leads route block successfully!")

    # 3. Add Modal: Nova Empresa
    idx_account_menu = c.find("modalOpen === 'account-menu'")
    idx_end_account = c.find("          )}", idx_account_menu)
    insert_pos_modal = idx_end_account + len("          )}")

    new_empresa_modal = """

          {/* 22. MODAL: NOVA EMPRESA (/empresas/nova 1:1) */}
          {modalOpen === 'new-empresa' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModalOpen(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-5 text-xs text-slate-700" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">🏢</span>
                    <h3 className="text-base font-extrabold text-[#1F2D30]">Cadastrar Nova Empresa</h3>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 hover:text-slate-600 font-bold text-lg cursor-pointer">✕</button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newEmpresaForm.name) return;
                    const createdEmp = {
                      id: `emp-${Date.now()}`,
                      name: newEmpresaForm.name,
                      sector: newEmpresaForm.sector,
                      size: newEmpresaForm.size,
                      phone: newEmpresaForm.phone || '(11) 2400-0000',
                      website: newEmpresaForm.website || 'https://empresa.com.br',
                      leadsCount: 1,
                      address: newEmpresaForm.address || 'Guarulhos - SP'
                    };
                    setEmpresas([createdEmp, ...empresas]);
                    setNewEmpresaForm({ name: '', email: '', phone: '', website: '', sector: 'Varejo e Comércio', size: '11-25', address: '' });
                    setModalOpen(null);
                    showToast(`Empresa "${createdEmp.name}" cadastrada com sucesso!`);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome da Empresa *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Comercial Varejista Guarulhense Ltda"
                      value={newEmpresaForm.name}
                      onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Setor de Atuação</label>
                      <select
                        value={newEmpresaForm.sector}
                        onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, sector: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs bg-white font-medium focus:outline-none focus:border-[#00A4B8]"
                      >
                        <option value="Varejo e Comércio">Varejo e Comércio</option>
                        <option value="Consultoria">Consultoria</option>
                        <option value="Educação">Educação</option>
                        <option value="Imóveis e Construção">Imóveis e Construção</option>
                        <option value="Indústria Geral">Indústria Geral</option>
                        <option value="Jurídico e Contábil">Jurídico e Contábil</option>
                        <option value="Saúde">Saúde</option>
                        <option value="Serviços Financeiros">Serviços Financeiros</option>
                        <option value="Serviços Sindicais">Serviços Sindicais</option>
                        <option value="Tecnologia">Tecnologia</option>
                        <option value="Transporte e Logística">Transporte e Logística</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Tamanho da Empresa</label>
                      <select
                        value={newEmpresaForm.size}
                        onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, size: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs bg-white font-medium focus:outline-none focus:border-[#00A4B8]"
                      >
                        <option value="1-5">1-5 colaboradores</option>
                        <option value="6-10">6-10 colaboradores</option>
                        <option value="11-25">11-25 colaboradores</option>
                        <option value="26-50">26-50 colaboradores</option>
                        <option value="51-200">51-200 colaboradores</option>
                        <option value="201-1000">201-1000 colaboradores</option>
                        <option value="1000+">Mais de 1000 colaboradores</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Telefone Comercial</label>
                      <input
                        type="text"
                        placeholder="(11) 2400-0000"
                        value={newEmpresaForm.phone}
                        onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, phone: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Website / Domínio</label>
                      <input
                        type="text"
                        placeholder="https://empresa.com.br"
                        value={newEmpresaForm.website}
                        onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, website: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Endereço Comercial</label>
                    <input
                      type="text"
                      placeholder="Rua, Número, Bairro, Guarulhos - SP"
                      value={newEmpresaForm.address}
                      onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, address: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                    />
                  </div>

                  <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setModalOpen(null)}
                      className="px-4 py-2 border border-slate-300 rounded-lg font-bold text-slate-600 hover:bg-slate-50 text-xs cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold rounded-lg text-xs shadow-sm cursor-pointer"
                    >
                      Salvar Empresa
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}"""

    c = c[:insert_pos_modal] + new_empresa_modal + c[insert_pos_modal:]
    print("Added new-empresa modal successfully!")

    with open('C:\\Datafishing\\standalone_crm.html', 'w', encoding='utf-8') as f:
        f.write(c)
    print("All Contatos updates applied successfully!")

if __name__ == '__main__':
    main()
