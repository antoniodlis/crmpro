# build_lp_jsx.py
# Generates the JSX string for Landing Pages routes:
# 1. 'lps' (Official Listing)
# 2. 'lp-details' (Official LP Statistics & Details 1:1)
# 3. 'new-lp-page' (Official Model Catalog)
# 4. 'lp-editor' (Official Visual Editor matching final_step_370.png)

def get_lp_jsx():
    return r'''              {/* ======================================================== */}
              {/* TELA 1: LISTAGEM OFICIAL DE LANDING PAGES (/landing-pages 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'lps' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-5 animate-fadeIn text-slate-800">
                  {/* Cabeçalho Oficial */}
                  <div className="flex items-center justify-between pb-2">
                    <div>
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Landing Pages</h1>
                    </div>
                    <div className="flex items-center space-x-3">
                      {/* Menu de mais ações do topo */}
                      <div className="relative">
                        <button
                          onClick={() => setActiveHeaderMenu(!activeHeaderMenu)}
                          className="w-9 h-9 rounded-full bg-[#D7F4FA] hover:bg-sky-200 text-[#008299] flex items-center justify-center font-bold text-lg transition cursor-pointer"
                          title="Mais opções"
                        >
                          ⋮
                        </button>
                        {activeHeaderMenu && (
                          <div className="absolute right-0 top-11 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-30 py-1.5 text-xs font-semibold animate-fadeIn">
                            <button
                              onClick={() => { setActiveHeaderMenu(false); navigateTo('settings'); showToast('Configurações de Domínios abertas.'); }}
                              className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2"
                            >
                              <span>🌐</span>
                              <span>Novo domínio</span>
                            </button>
                            <button
                              onClick={() => { setActiveHeaderMenu(false); showToast('Redirecionamento de URLs configurado.'); }}
                              className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2"
                            >
                              <span>↪</span>
                              <span>Redirecionamento</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Botão Analisar Performance */}
                      <button
                        onClick={() => navigateTo('analytics')}
                        className="bg-[#D7F4FA] hover:bg-sky-200 text-[#008299] font-bold px-4 py-2 rounded-lg text-xs transition cursor-pointer shadow-2xs"
                      >
                        Analisar performance
                      </button>

                      {/* Botão Primário Criar Landing Page */}
                      <button
                        onClick={() => navigateTo('new-lp-page')}
                        className="bg-[#0C3243] hover:bg-slate-900 text-white font-bold px-5 py-2 rounded-lg text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
                      >
                        <span className="text-sm font-black">+</span>
                        <span>Criar Landing Page</span>
                      </button>
                    </div>
                  </div>

                  {/* Banner Informativo GA4 Oficial */}
                  {showGa4Banner && (
                    <div className="bg-[#F0F8FB] border-l-4 border-[#00A4B8] rounded-r-xl p-3.5 flex items-center justify-between text-xs text-slate-700 shadow-2xs">
                      <div className="flex items-center space-x-2.5">
                        <span className="text-base text-[#00A4B8]">📊</span>
                        <span>
                          Este relatório está sendo atualizado pelo Google Analytics 4.{' '}
                          <a href="#ga4" onClick={(e) => { e.preventDefault(); showToast('Painel GA4 oficial sincronizado.'); }} className="text-[#008299] font-bold hover:underline">
                            Entenda como analisar
                          </a>
                        </span>
                      </div>
                      <button onClick={() => setShowGa4Banner(false)} className="text-slate-400 hover:text-slate-600 font-bold px-2 py-0.5 cursor-pointer">
                        ✕
                      </button>
                    </div>
                  )}

                  {/* Barra de Filtros e Busca Oficial */}
                  <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-2xs space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                      {/* Buscar pelo nome */}
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Buscar pelo nome"
                          value={lpSearchQuery}
                          onChange={(e) => setLpSearchQuery(e.target.value)}
                          className="w-full pl-3 pr-8 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#00A4B8]"
                        />
                        <span className="absolute right-2.5 top-2.5 text-slate-400 text-xs">🔍</span>
                      </div>

                      {/* Selecionar Domínio */}
                      <div>
                        <select
                          value={lpDomainFilter}
                          onChange={(e) => setLpDomainFilter(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs font-medium text-slate-700 focus:outline-none focus:border-[#00A4B8]"
                        >
                          <option value="todos">Selecionar domínio (Todos)</option>
                          <option value="conteudo.sincomercioguarulhos.com.br">conteudo.sincomercioguarulhos.com.br</option>
                        </select>
                      </div>

                      {/* Dados de Conversão Dropdown */}
                      <div>
                        <select
                          value={lpConversionFilter}
                          onChange={(e) => setLpConversionFilter(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs font-semibold text-[#008299] focus:outline-none focus:border-[#00A4B8]"
                        >
                          <option value="none">Dados de conversão: não mostrar</option>
                          <option value="30days">Dados de conversão: últimos 30 dias</option>
                          <option value="14days">Dados de conversão: últimos 14 dias</option>
                          <option value="7days">Dados de conversão: últimos 7 dias</option>
                          <option value="this_week">Dados de conversão: esta semana</option>
                          <option value="last_week">Dados de conversão: semana anterior</option>
                          <option value="last_month">Dados de conversão: mês anterior</option>
                        </select>
                      </div>

                      {/* Alterada em Qualquer Período */}
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setLpDatePickerOpen(!lpDatePickerOpen)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs font-medium text-slate-700 flex items-center justify-between hover:bg-slate-50 cursor-pointer"
                        >
                          <span>Alterada em qualquer período</span>
                          <span>📅</span>
                        </button>
                        {lpDatePickerOpen && (
                          <div className="absolute right-0 top-11 bg-white border border-slate-200 rounded-xl shadow-xl z-20 p-3 w-64 text-xs animate-fadeIn">
                            <div className="font-bold text-slate-700 mb-2">Filtrar por data de alteração</div>
                            <div className="grid grid-cols-2 gap-2 mb-2">
                              <button onClick={() => { setLpDatePickerOpen(false); showToast('Filtro aplicado: Hoje'); }} className="p-1.5 bg-slate-50 hover:bg-sky-50 rounded text-center text-slate-700 font-semibold">Hoje</button>
                              <button onClick={() => { setLpDatePickerOpen(false); showToast('Filtro aplicado: Esta semana'); }} className="p-1.5 bg-slate-50 hover:bg-sky-50 rounded text-center text-slate-700 font-semibold">Esta semana</button>
                              <button onClick={() => { setLpDatePickerOpen(false); showToast('Filtro aplicado: Este mês'); }} className="p-1.5 bg-slate-50 hover:bg-sky-50 rounded text-center text-slate-700 font-semibold">Este mês</button>
                              <button onClick={() => { setLpDatePickerOpen(false); showToast('Filtro aplicado: Ano de 2026'); }} className="p-1.5 bg-slate-50 hover:bg-sky-50 rounded text-center text-slate-700 font-semibold">Ano de 2026</button>
                            </div>
                            <button onClick={() => setLpDatePickerOpen(false)} className="w-full py-1 text-center text-red-600 font-bold hover:underline">Limpar data</button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Pill ativa do filtro de conversão */}
                    {lpConversionFilter !== 'none' && (
                      <div className="flex items-center space-x-2 pt-1 border-t border-slate-100">
                        <span className="bg-sky-50 text-[#008299] border border-sky-200 text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1.5">
                          <span>Dados de conversão: {lpConversionFilter === '30days' ? 'últimos 30 dias' : lpConversionFilter === '7days' ? 'últimos 7 dias' : 'período selecionado'}</span>
                          <button onClick={() => setLpConversionFilter('none')} className="hover:text-red-600 cursor-pointer">×</button>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Abas de Status Oficiais do RD Station */}
                  <div className="flex items-center space-x-6 border-b border-slate-200 text-xs font-bold text-slate-500">
                    {[
                      { id: 'todas', label: `Todas (${landingPages.length + 46})` },
                      { id: 'publicadas', label: 'Publicadas' },
                      { id: 'alteracoes', label: 'Alterações não publicadas' },
                      { id: 'rascunhos', label: 'Rascunhos' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setLpStatusTab(tab.id)}
                        className={`pb-3 transition cursor-pointer ${
                          lpStatusTab === tab.id
                            ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-extrabold'
                            : 'hover:text-slate-800'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tabela Oficial de Landing Pages */}
                  <div className="border border-slate-200 rounded-xl overflow-visible bg-white shadow-2xs">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px] tracking-wider">
                        <tr>
                          <th className="py-3.5 px-4 cursor-pointer hover:text-slate-900">
                            Nome da Landing Page ▾
                          </th>
                          <th className="py-3.5 px-4 cursor-pointer hover:text-slate-900">
                            Data de Alteração ▾
                          </th>
                          {lpConversionFilter !== 'none' && (
                            <>
                              <th className="py-3.5 px-4 text-center">Visitantes no Período</th>
                              <th className="py-3.5 px-4 text-center">Taxa de Conversão</th>
                              <th className="py-3.5 px-4 text-center">Leads no Período</th>
                            </>
                          )}
                          <th className="py-3.5 px-4 text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {landingPages
                          .filter(lp => lpStatusTab === 'todas' || (lpStatusTab === 'publicadas' && lp.status === 'Publicada') || (lpStatusTab === 'rascunhos' && lp.status === 'Rascunho'))
                          .filter(lp => lp.title.toLowerCase().includes(lpSearchQuery.toLowerCase()))
                          .map((lp) => (
                            <tr key={lp.id} className="hover:bg-slate-50/70 transition">
                              {/* Nome, Subdomínio e Status */}
                              <td className="py-3.5 px-4">
                                <div className="text-[10px] text-slate-400 font-mono">
                                  {lp.subdomain || 'conteudo.sincomercioguarulhos.com.br'}
                                </div>
                                <div className="flex items-center space-x-2.5 mt-0.5">
                                  <button
                                    onClick={() => {
                                      setSelectedLp(lp);
                                      navigateTo('lp-details');
                                    }}
                                    className="font-bold text-sm text-[#0077b6] hover:underline text-left cursor-pointer"
                                    title="Ver estatísticas detalhadas da página"
                                  >
                                    {lp.title}
                                  </button>
                                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                                    lp.status === 'Publicada'
                                      ? 'bg-[#E1F7EC] text-[#0E8A4C] border border-emerald-200'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}>
                                    {lp.status}
                                  </span>
                                </div>
                              </td>

                              {/* Data de Alteração */}
                              <td className="py-3.5 px-4 text-slate-500 font-medium whitespace-nowrap">
                                {lp.date}
                              </td>

                              {/* Métricas Dinâmicas no Período */}
                              {lpConversionFilter !== 'none' && (
                                <>
                                  <td className="py-3.5 px-4 text-center font-bold text-slate-700">
                                    <span className="text-emerald-600 mr-1">↑</span>
                                    {lp.visitors.toLocaleString('pt-BR')}
                                  </td>
                                  <td className="py-3.5 px-4 text-center font-extrabold text-slate-800">
                                    {lp.rate}
                                  </td>
                                  <td className="py-3.5 px-4 text-center font-bold text-emerald-700">
                                    <span className="text-emerald-600 mr-1">↑</span>
                                    {lp.conversions}
                                  </td>
                                </>
                              )}

                              {/* Coluna de Ações Oficiais (Ver Estatísticas + Dropdown ⋮ de 9 opções) */}
                              <td className="py-3.5 px-4 text-right whitespace-nowrap relative">
                                <div className="flex items-center justify-end space-x-2">
                                  {/* Botão Ver Estatísticas */}
                                  <button
                                    onClick={() => {
                                      setSelectedLp(lp);
                                      navigateTo('lp-details');
                                    }}
                                    className="px-3.5 py-1.5 bg-[#D7F4FA] hover:bg-sky-200 text-[#008299] font-bold rounded-full transition cursor-pointer text-xs"
                                  >
                                    Ver estatísticas
                                  </button>

                                  {/* Menu de 3 Pontinhos com as 9 Opções Oficiais */}
                                  <div className="relative">
                                    <button
                                      onClick={() => setActiveLpMenuId(activeLpMenuId === lp.id ? null : lp.id)}
                                      className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-600 font-bold flex items-center justify-center cursor-pointer text-base transition"
                                      title="Opções da Landing Page"
                                    >
                                      ⋮
                                    </button>

                                    {activeLpMenuId === lp.id && (
                                      <div
                                        className="absolute right-0 top-9 w-52 bg-white border border-slate-200 rounded-xl shadow-2xl z-30 py-1.5 text-xs font-semibold text-slate-700 text-left animate-fadeIn"
                                        onMouseLeave={() => setActiveLpMenuId(null)}
                                      >
                                        <button
                                          onClick={() => {
                                            setActiveLpMenuId(null);
                                            const updated = landingPages.map(item => item.id === lp.id ? { ...item, status: item.status === 'Publicada' ? 'Rascunho' : 'Publicada' } : item);
                                            setLandingPages(updated);
                                            showToast(`Status da Landing Page alterado para: ${lp.status === 'Publicada' ? 'Rascunho' : 'Publicada'}`);
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 flex items-center space-x-2"
                                        >
                                          <span>⏸</span>
                                          <span>{lp.status === 'Publicada' ? 'Despublicar' : 'Publicar'}</span>
                                        </button>

                                        <button
                                          onClick={() => {
                                            setActiveLpMenuId(null);
                                            setSelectedLp(lp);
                                            setModalOpen('lp-preview');
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 flex items-center space-x-2"
                                        >
                                          <span>👁</span>
                                          <span>Visualizar</span>
                                        </button>

                                        <button
                                          onClick={() => {
                                            setActiveLpMenuId(null);
                                            setSelectedLp(lp);
                                            navigateTo('lp-editor');
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 flex items-center space-x-2 text-[#0077b6] font-bold"
                                        >
                                          <span>✎</span>
                                          <span>Editar</span>
                                        </button>

                                        <button
                                          onClick={() => {
                                            setActiveLpMenuId(null);
                                            const duplicated = {
                                              ...lp,
                                              id: `lp-${Date.now()}`,
                                              title: `${lp.title} (Cópia)`,
                                              slug: `${lp.slug}-copia`,
                                              visitors: 0,
                                              conversions: 0,
                                              rate: '0,00%',
                                              date: 'Agora'
                                            };
                                            setLandingPages([duplicated, ...landingPages]);
                                            showToast(`Landing Page duplicada com sucesso: "${duplicated.title}"!`);
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 flex items-center space-x-2"
                                        >
                                          <span>📋</span>
                                          <span>Duplicar</span>
                                        </button>

                                        <button
                                          onClick={() => {
                                            setActiveLpMenuId(null);
                                            handleExportCSV();
                                            showToast('Exportando relatório de conversões...');
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 flex items-center space-x-2"
                                        >
                                          <span>📥</span>
                                          <span>Exportar conversões</span>
                                        </button>

                                        <button
                                          onClick={() => {
                                            setActiveLpMenuId(null);
                                            setSelectedLp(lp);
                                            navigateTo('lp-details');
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 flex items-center space-x-2"
                                        >
                                          <span>📊</span>
                                          <span>Estatísticas</span>
                                        </button>

                                        <button
                                          onClick={() => {
                                            setActiveLpMenuId(null);
                                            showToast('Módulo de Conteúdo Dinâmico por Segmentação ativado.');
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 flex items-center justify-between"
                                        >
                                          <div className="flex items-center space-x-2">
                                            <span>🔀</span>
                                            <span>Criar conteúdo dinâmico</span>
                                          </div>
                                          <span className="bg-[#D7F4FA] text-[#008299] text-[9px] font-black px-1.5 py-0.5 rounded uppercase">NOVO</span>
                                        </button>

                                        <button
                                          onClick={() => {
                                            setActiveLpMenuId(null);
                                            setSelectedLp(lp);
                                            navigateTo('lp-details');
                                            setLpDrawerOpen('teste_ab');
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 flex items-center space-x-2"
                                        >
                                          <span>🧪</span>
                                          <span>Criar Teste A/B</span>
                                        </button>

                                        <div className="border-t border-slate-100 my-1"></div>

                                        <button
                                          onClick={() => {
                                            setActiveLpMenuId(null);
                                            if (confirm(`Tem certeza que deseja excluir a Landing Page "${lp.title}"?`)) {
                                              setLandingPages(landingPages.filter(item => item.id !== lp.id));
                                              showToast(`Landing Page "${lp.title}" excluída com sucesso.`);
                                            }
                                          }}
                                          className="w-full px-4 py-2 hover:bg-red-50 text-red-600 flex items-center space-x-2 font-bold"
                                        >
                                          <span>🗑</span>
                                          <span>Excluir</span>
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Paginação e Nota de Rodapé Oficial */}
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
                    <div className="flex items-center space-x-2">
                      <span>Exibindo 10 de 50</span>
                      <select className="border border-slate-300 rounded px-2 py-1 bg-white text-xs">
                        <option>10</option>
                        <option>25</option>
                        <option>50</option>
                      </select>
                    </div>

                    <div className="flex items-center space-x-1 font-bold">
                      <button className="px-2.5 py-1 text-slate-400 border border-slate-200 rounded cursor-not-allowed">Anterior</button>
                      <button className="px-2.5 py-1 bg-[#0C3243] text-white rounded">1</button>
                      <button onClick={() => showToast('Página 2')} className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50">2</button>
                      <button onClick={() => showToast('Página 3')} className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50">3</button>
                      <button onClick={() => showToast('Página 4')} className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50">4</button>
                      <button onClick={() => showToast('Página 5')} className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50">5</button>
                      <button onClick={() => showToast('Próxima Página')} className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50">Próxima</button>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 text-center pt-2">
                    Os dados de conversão foram contabilizados até 17/11/2026 às 14:31 (GMT -03:00) e serão atualizados novamente em 2 horas.
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA 2: DETALHES E ESTATÍSTICAS DA LP (/landing-pages/9103501 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'lp-details' && selectedLp && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800 relative">
                  {/* Breadcrumb de Retorno */}
                  <div>
                    <button
                      onClick={() => navigateTo('lps')}
                      className="text-xs font-bold text-[#008299] hover:underline flex items-center space-x-1 cursor-pointer"
                    >
                      <span>←</span>
                      <span>Landing Pages</span>
                    </button>
                  </div>

                  {/* Header da Landing Page */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-3">
                        <h1 className="text-2xl font-extrabold text-[#1F2D30]">{selectedLp.title}</h1>
                        <span className="bg-[#E1F7EC] text-[#0E8A4C] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-emerald-200">
                          {selectedLp.status || 'PUBLICADA'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs">
                        <a
                          href={`https://${selectedLp.subdomain || 'conteudo.sincomercioguarulhos.com.br'}/${selectedLp.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => { e.preventDefault(); setModalOpen('lp-preview'); }}
                          className="font-mono bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded-full transition"
                        >
                          https://{selectedLp.subdomain || 'conteudo.sincomercioguarulhos.com.br'}/{selectedLp.slug}
                        </a>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        identificador: <strong className="text-slate-600 font-mono">{selectedLp.slug}</strong> · Alterada em: {selectedLp.date}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2.5">
                      {/* Menu de mais opções */}
                      <button
                        onClick={() => setLpDrawerOpen('mais_info')}
                        className="w-9 h-9 rounded-full bg-[#D7F4FA] hover:bg-sky-200 text-[#008299] flex items-center justify-center font-bold text-lg transition cursor-pointer"
                        title="Mais informações"
                      >
                        ⋮
                      </button>

                      {/* Botão Teste A/B */}
                      <button
                        onClick={() => setLpDrawerOpen('teste_ab')}
                        className="bg-[#D7F4FA] hover:bg-sky-200 text-[#008299] font-bold px-3.5 py-2 rounded-full text-xs transition flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>🧪</span>
                        <span>Teste A/B</span>
                      </button>

                      {/* Botão Pré-visualizar */}
                      <button
                        onClick={() => setModalOpen('lp-preview')}
                        className="bg-[#D7F4FA] hover:bg-sky-200 text-[#008299] font-bold px-3.5 py-2 rounded-full text-xs transition flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>👁</span>
                        <span>Pré-visualizar</span>
                      </button>

                      {/* Botão Editar Landing Page */}
                      <button
                        onClick={() => navigateTo('lp-editor')}
                        className="bg-[#0C3243] hover:bg-slate-900 text-white font-bold px-5 py-2 rounded-lg text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
                      >
                        <span>✎</span>
                        <span>Editar Landing Page</span>
                      </button>
                    </div>
                  </div>

                  {/* Abas: Dados consolidados vs Dispositivo */}
                  <div className="flex items-center space-x-6 border-b border-slate-200 text-xs font-bold text-slate-500">
                    <button
                      onClick={() => setLpDetailsTab('dados_consolidados')}
                      className={`pb-3 transition cursor-pointer ${
                        lpDetailsTab === 'dados_consolidados'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-extrabold'
                          : 'hover:text-slate-800'
                      }`}
                    >
                      Dados consolidados
                    </button>
                    <button
                      onClick={() => setLpDetailsTab('dispositivo')}
                      className={`pb-3 transition cursor-pointer ${
                        lpDetailsTab === 'dispositivo'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-extrabold'
                          : 'hover:text-slate-800'
                      }`}
                    >
                      Dados por dispositivo
                    </button>
                  </div>

                  {/* Big Numbers Funnel 1:1 Oficial RD Station */}
                  <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-2xs">
                    <div className="flex items-center justify-center max-w-2xl mx-auto">
                      {/* Card Visitantes */}
                      <div className="flex-1 bg-[#ECEEEF] rounded-xl p-6 text-center shadow-inner">
                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Visitantes por Canal</div>
                        <div className="text-4xl font-extrabold text-[#1F2D30] mt-2">
                          {selectedLp.visitors || 63}
                        </div>
                      </div>

                      {/* Conector Seta Pentagonal de Conversão */}
                      <div className="relative z-10 -mx-3 flex items-center justify-center">
                        <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded shadow-lg flex items-center space-x-1">
                          <span>{selectedLp.rate || '58%'}</span>
                          <span>▶</span>
                        </div>
                      </div>

                      {/* Card Leads */}
                      <div
                        onClick={() => setLpDrawerOpen('leads')}
                        className="flex-1 bg-[#00C1D7] text-white rounded-xl p-6 text-center shadow-md cursor-pointer hover:opacity-95 transition"
                        title="Clique para ver a lista de Leads"
                      >
                        <div className="text-[11px] font-bold opacity-90 uppercase tracking-wider">Leads</div>
                        <div className="text-4xl font-black mt-2">
                          {selectedLp.conversions || 37}
                        </div>
                        <div className="text-[10px] font-bold underline mt-1 opacity-90">Visualizar Leads →</div>
                      </div>
                    </div>
                  </div>

                  {/* Gráfico e Tabela de Canais de Aquisição */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <button
                        onClick={() => setLpDrawerOpen('leads')}
                        className="text-xs font-bold text-[#008299] hover:underline flex items-center space-x-1"
                      >
                        <span>Visualizar Leads ({selectedLp.conversions || 37})</span>
                        <span>→</span>
                      </button>

                      <div className="flex items-center space-x-3 text-xs">
                        <select className="border border-slate-300 rounded px-2.5 py-1 bg-white text-slate-700 font-medium">
                          <option>Visualizar por dia</option>
                          <option>Visualizar por semana</option>
                          <option>Visualizar por mês</option>
                        </select>

                        <div className="bg-slate-100 p-0.5 rounded-lg flex space-x-1">
                          <button
                            onClick={() => setLpDetailsChartType('bar')}
                            className={`px-3 py-1 rounded text-xs font-bold transition ${
                              lpDetailsChartType === 'bar' ? 'bg-[#0C3243] text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Barras
                          </button>
                          <button
                            onClick={() => setLpDetailsChartType('line')}
                            className={`px-3 py-1 rounded text-xs font-bold transition ${
                              lpDetailsChartType === 'line' ? 'bg-[#0C3243] text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Linhas
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Gráfico SVG de Barras Diárias */}
                    <div className="h-56 w-full pt-4">
                      <svg viewBox="0 0 900 180" className="w-full h-full overflow-visible">
                        {/* Linhas de grade horizontal */}
                        <line x1="50" y1="20" x2="880" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                        <text x="40" y="24" fontSize="10" fill="#94a3b8" textAnchor="end">12</text>
                        <line x1="50" y1="60" x2="880" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                        <text x="40" y="64" fontSize="10" fill="#94a3b8" textAnchor="end">8</text>
                        <line x1="50" y1="100" x2="880" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                        <text x="40" y="104" fontSize="10" fill="#94a3b8" textAnchor="end">4</text>
                        <line x1="50" y1="140" x2="880" y2="140" stroke="#e2e8f0" strokeWidth="1" />
                        <text x="40" y="144" fontSize="10" fill="#94a3b8" textAnchor="end">0</text>

                        {/* Barras por dia de Novembro */}
                        {[
                          { day: '01', val1: 0, val2: 0 },
                          { day: '03', val1: 1, val2: 1 },
                          { day: '05', val1: 0, val2: 0 },
                          { day: '07', val1: 2, val2: 1 },
                          { day: '09', val1: 1, val2: 0 },
                          { day: '11', val1: 4, val2: 3 },
                          { day: '12', val1: 10, val2: 8 },
                          { day: '13', val1: 14, val2: 9 },
                          { day: '14', val1: 12, val2: 7 },
                          { day: '15', val1: 8, val2: 4 },
                          { day: '16', val1: 7, val2: 5 },
                          { day: '17', val1: 4, val2: 2 },
                        ].map((d, i) => {
                          const x = 70 + i * 66;
                          const h1 = d.val1 * 8;
                          const h2 = d.val2 * 8;
                          return (
                            <g key={d.day}>
                              <rect x={x} y={140 - h1} width="16" height={h1} rx="2" fill="#7c3aed" opacity="0.8" />
                              <rect x={x + 18} y={140 - h2} width="16" height={h2} rx="2" fill="#ec4899" opacity="0.8" />
                              <text x={x + 17} y="158" fontSize="10" fill="#64748b" textAnchor="middle">{d.day}/11</text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    {/* Legenda de Canais */}
                    <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500 pt-3 border-t border-slate-100">
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#7c3aed]"></span><span>Tráfego Direto</span></div>
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#ec4899]"></span><span>Email Marketing</span></div>
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#00A4B8]"></span><span>Referências</span></div>
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"></span><span>Redes Sociais</span></div>
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></span><span>Busca Orgânica</span></div>
                    </div>

                    {/* Tabela de Canais Oficial */}
                    <div className="pt-4">
                      <h3 className="font-bold text-sm text-[#1F2D30] mb-3">Canais de Aquisição e Taxa de Conversão</h3>
                      <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px]">
                            <tr>
                              <th className="py-3 px-4">Canais</th>
                              <th className="py-3 px-4 text-center">Visitantes Únicos</th>
                              <th className="py-3 px-4 text-center">Leads</th>
                              <th className="py-3 px-4 text-right">Taxa de Conversões</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {[
                              { name: 'Tráfego Direto', desc: 'Endereço inserido diretamente no navegador', visitors: 48, leads: 33, rate: '69%' },
                              { name: 'Email', desc: 'Links em campanhas de email marketing', visitors: 7, leads: 2, rate: '29%' },
                              { name: 'Referências', desc: 'Sites ou páginas fora do domínio configurado', visitors: 6, leads: 1, rate: '17%' },
                              { name: 'Redes Sociais', desc: 'Links em redes sociais como Instagram, Facebook', visitors: 2, leads: 0, rate: '0%' },
                              { name: 'Busca Orgânica', desc: 'Mecanismos de busca do Google e Bing', visitors: 0, leads: 0, rate: '0%' },
                              { name: 'Mídia Paga', desc: 'Anúncios pagos no Google Ads e Meta Ads', visitors: 0, leads: 0, rate: '0%' },
                            ].map((ch) => (
                              <tr key={ch.name} className="hover:bg-slate-50">
                                <td className="py-3 px-4">
                                  <div className="font-bold text-slate-800">{ch.name}</div>
                                  <div className="text-[11px] text-slate-400">{ch.desc}</div>
                                </td>
                                <td className="py-3 px-4 text-center font-bold text-slate-700">{ch.visitors}</td>
                                <td className="py-3 px-4 text-center font-bold text-emerald-600">{ch.leads}</td>
                                <td className="py-3 px-4 text-right font-extrabold text-[#008299]">{ch.rate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Gaveta Lateral Oficial: Lista de Leads (37 leads) */}
                  {lpDrawerOpen === 'leads' && (
                    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs animate-fadeIn" onClick={() => setLpDrawerOpen(null)}>
                      <div className="w-96 bg-white h-full shadow-2xl flex flex-col border-l border-slate-200" onClick={(e) => e.stopPropagation()}>
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                          <div>
                            <h4 className="font-extrabold text-base text-[#1F2D30]">Lista de Leads</h4>
                            <div className="text-xs text-slate-500 mt-0.5">LEADS: <strong>{selectedLp.conversions || 37}</strong></div>
                          </div>
                          <button onClick={() => setLpDrawerOpen(null)} className="text-slate-400 hover:text-slate-700 font-bold text-lg">✕</button>
                        </div>

                        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-2">
                          {(selectedLp.leadsList || [
                            { name: 'Silas Ferreira da Silva', email: 'silas.rh@bmpbeneficios.com.br', company: 'BMP Utilidades Domésticas S/A', date: '17/11/2026 às 00:58' },
                            { name: 'Ana Paula Botelho', email: 'anapaula@botelhocontabil.com.br', company: 'Contabilidade Botelho & Associados', date: '16/11/2026 às 16:31' },
                            { name: 'Aline Dias Menandro Hashioko', email: 'aline@controllercondominios.com.br', company: 'Controller Administradora de Condominios Ltda', date: '16/11/2026 às 15:12' },
                            { name: 'Daniela Beatriz Souza', email: 'daniela.souza@guarulhoslog.com.br', company: 'Guarulhos Logística e Cargas', date: '16/11/2026 às 14:00' },
                            { name: 'Claudineia Paquiel', email: 'claudineia@rhpaquiel.com.br', company: 'Paquiel RH & Gestão', date: '15/11/2026 às 18:22' },
                            { name: 'Michelly Amanda Goularte', email: 'michelly@goularteassessoria.com.br', company: 'Goularte Assessoria Contábil', date: '15/11/2026 às 11:45' },
                          ]).map((ld, i) => (
                            <div
                              key={i}
                              onClick={() => {
                                setLpDrawerOpen(null);
                                navigateTo('leads');
                              }}
                              className="p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition"
                            >
                              <div className="font-bold text-xs text-[#0077b6]">{ld.name}</div>
                              <div className="text-[11px] text-slate-500">{ld.email}</div>
                              <div className="text-[10px] text-slate-400 mt-1">{ld.company} · {ld.date}</div>
                            </div>
                          ))}
                        </div>

                        <div className="p-4 border-t border-slate-200 bg-slate-50">
                          <button
                            onClick={() => {
                              showToast('Mais 10 leads carregados.');
                            }}
                            className="w-full bg-[#D7F4FA] text-[#008299] text-xs font-bold py-2 rounded-lg hover:bg-sky-200 transition"
                          >
                            Carregar mais resultados
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Gaveta Lateral Oficial: Mais Informações */}
                  {lpDrawerOpen === 'mais_info' && (
                    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs animate-fadeIn" onClick={() => setLpDrawerOpen(null)}>
                      <div className="w-96 bg-white h-full shadow-2xl flex flex-col p-6 space-y-5 border-l border-slate-200" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                          <h4 className="font-extrabold text-base text-[#1F2D30]">Mais informações</h4>
                          <button onClick={() => setLpDrawerOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                        </div>

                        <div className="space-y-4 text-xs text-slate-700">
                          <div>
                            <div className="text-slate-400 font-bold uppercase text-[10px]">Data de criação</div>
                            <div className="font-semibold text-slate-800 mt-0.5">06/04/2026 às 10:25</div>
                          </div>
                          <div>
                            <div className="text-slate-400 font-bold uppercase text-[10px]">Última atualização</div>
                            <div className="font-semibold text-slate-800 mt-0.5">{selectedLp.date}</div>
                          </div>
                          <div>
                            <div className="text-slate-400 font-bold uppercase text-[10px]">Identificador da conversão</div>
                            <div className="inline-block bg-slate-100 font-mono text-slate-700 px-2.5 py-1 rounded text-xs mt-1">
                              {selectedLp.slug}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 font-bold uppercase text-[10px]">Atividade no Lead Scoring</div>
                            <select className="w-full border border-slate-300 rounded-lg p-2 text-xs mt-1 bg-white">
                              <option>Sem regra para Lead Scoring</option>
                              <option>Conversões Topo de Funil (+15 pts)</option>
                              <option>Conversões Meio de Funil (+25 pts)</option>
                              <option>Conversões Fundo de Funil (+40 pts)</option>
                            </select>
                          </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100">
                          <button onClick={() => setLpDrawerOpen(null)} className="w-full bg-[#0C3243] text-white text-xs font-bold py-2.5 rounded-lg">
                            Fechar
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Popover Oficial Teste A/B */}
                  {lpDrawerOpen === 'teste_ab' && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-fadeIn" onClick={() => setLpDrawerOpen(null)}>
                      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 text-center space-y-4" onClick={(e) => e.stopPropagation()}>
                        <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center text-3xl mx-auto">
                          🧪
                        </div>
                        <h3 className="text-lg font-extrabold text-[#1F2D30]">Aumente as chances de converter mais</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Crie uma variação com título, chamada ou cores diferentes. O tráfego será dividido 50/50 e você saberá qual versão gera mais Leads!
                        </p>
                        <div className="pt-2 flex items-center space-x-2">
                          <button onClick={() => setLpDrawerOpen(null)} className="flex-1 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg">
                            Cancelar
                          </button>
                          <button
                            onClick={() => {
                              setLpDrawerOpen(null);
                              showToast('Variação B criada com sucesso! Teste A/B em andamento.');
                            }}
                            className="flex-1 py-2 bg-[#0C3243] text-white text-xs font-bold rounded-lg hover:bg-slate-900"
                          >
                            Criar Teste A/B
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA 3: CATÁLOGO DE MODELOS DE LANDING PAGE (/landing-pages/nova) */}
              {/* ======================================================== */}
              {currentRoute === 'new-lp-page' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => navigateTo('lps')}
                        className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition font-bold cursor-pointer"
                        title="Voltar para Landing Pages"
                      >
                        ← Voltar
                      </button>
                      <div>
                        <div className="text-xs text-slate-400 uppercase font-semibold">Conversão &gt; Nova Página</div>
                        <h1 className="text-2xl font-extrabold text-[#0C3243]">Escolha um Modelo de Landing Page</h1>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Buscar modelo de LP..."
                          value={lpTemplateSearch}
                          onChange={(e) => setLpTemplateSearch(e.target.value)}
                          className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#00c5ff]"
                        />
                        <span className="absolute left-2.5 top-2 text-slate-400 text-xs">🔍</span>
                      </div>
                    </div>
                  </div>

                  {/* Filtro de Categorias */}
                  <div className="flex space-x-2 pb-2">
                    {[
                      { id: 'todas', label: 'Todos os Modelos' },
                      { id: 'eventos', label: 'Eventos & Cursos' },
                      { id: 'leads', label: 'Geração de Leads & E-books' },
                      { id: 'venda', label: 'Venda de Serviços & Benefícios' },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setLpTemplateCategory(cat.id)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                          lpTemplateCategory === cat.id
                            ? 'bg-[#0C3243] text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  {/* Catálogo de Modelos Visuais */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                    {lpTemplatesCatalog
                      .filter(t => lpTemplateCategory === 'todas' || t.category === lpTemplateCategory || t.category === 'todas')
                      .filter(t => t.name.toLowerCase().includes(lpTemplateSearch.toLowerCase()))
                      .map((tpl) => (
                        <div
                          key={tpl.id}
                          className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between group"
                        >
                          <div
                            style={{ backgroundColor: tpl.color }}
                            className="h-44 p-6 flex flex-col justify-between text-white relative overflow-hidden"
                          >
                            <div className="flex items-center justify-between">
                              <span className="bg-white/20 backdrop-blur-xs text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                {tpl.badge}
                              </span>
                              <span className="text-xs opacity-75">RD Marketing</span>
                            </div>

                            <div>
                              <div className="text-xs uppercase tracking-wide opacity-80 font-bold">Sincomércio Guarulhos</div>
                              <h3 className="font-extrabold text-base leading-tight mt-1 line-clamp-2">
                                {tpl.headline}
                              </h3>
                            </div>

                            <div className="pt-2">
                              <span className="bg-white text-slate-900 text-[10px] font-extrabold px-3 py-1 rounded-md shadow-xs inline-block">
                                {tpl.cta}
                              </span>
                            </div>
                          </div>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div>
                              <h4 className="font-bold text-sm text-[#0C3243] group-hover:text-[#0082c4] transition">
                                {tpl.name}
                              </h4>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                {tpl.desc}
                              </p>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                              <button
                                onClick={() => {
                                  setSelectedLp({
                                    id: `lp-${Date.now()}`,
                                    title: tpl.headline,
                                    slug: tpl.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
                                    visitors: 0,
                                    conversions: 0,
                                    rate: '0,00%',
                                    status: 'Publicada',
                                    date: 'Hoje',
                                    themeColor: tpl.color,
                                    ctaText: tpl.cta
                                  });
                                  setModalOpen('lp-preview');
                                }}
                                className="text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                              >
                                Visualizar Exemplo
                              </button>

                              <button
                                onClick={() => {
                                  const newLpItem = {
                                    id: `lp-${Date.now()}`,
                                    title: tpl.name,
                                    slug: tpl.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
                                    visitors: 1,
                                    conversions: 0,
                                    rate: '0,00%',
                                    status: 'Publicada',
                                    date: 'Hoje',
                                    themeColor: tpl.color,
                                    headline: tpl.headline,
                                    ctaText: tpl.cta
                                  };
                                  setLandingPages([newLpItem, ...landingPages]);
                                  setSelectedLp(newLpItem);
                                  navigateTo('lp-editor');
                                  showToast(`Landing Page "${newLpItem.title}" criada! Abrindo o editor visual.`);
                                }}
                                className="bg-[#0082c4] hover:bg-sky-700 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-xs transition cursor-pointer"
                              >
                                Selecionar Modelo →
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA 4: EDITOR VISUAL OFICIAL 1:1 (/landing-pages/9103501/editar) */}
              {/* ======================================================== */}
              {currentRoute === 'lp-editor' && (selectedLp || landingPages[0]) && (() => {
                const lpItem = selectedLp || landingPages[0];
                return (
                  <div className="flex-1 flex flex-col h-full bg-[#1e293b] overflow-hidden text-slate-800">
                    {/* Topbar Oficial do Editor RD Station */}
                    <div className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 shadow-xs z-20">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => navigateTo('lps')}
                          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold transition cursor-pointer"
                          title="Voltar para a lista"
                        >
                          ←
                        </button>
                        <div className="flex items-center space-x-2">
                          <span className="font-extrabold text-sm text-[#0C3243]">{lpItem.title}</span>
                          <span className="text-slate-300">|</span>
                          <span className="text-[11px] text-slate-400 font-mono">
                            {lpItem.subdomain || 'conteudo.sincomercioguarulhos.com.br'}/{lpItem.slug}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1 pl-3 text-slate-400 text-xs">
                          <button onClick={() => showToast('Desfazer (Ctrl+Z)')} className="p-1 hover:text-slate-700 font-bold" title="Desfazer">↶</button>
                          <button onClick={() => showToast('Refazer (Ctrl+Y)')} className="p-1 hover:text-slate-700 font-bold" title="Refazer">↷</button>
                          <span className="text-emerald-500 ml-1 text-xs" title="Salvamento automático ativado">☁ ✓</span>
                        </div>
                      </div>

                      {/* Viewport Toggles (Desktop / Mobile) e Ações Principais */}
                      <div className="flex items-center space-x-3">
                        <div className="bg-slate-100 p-1 rounded-lg flex space-x-1 text-xs font-bold">
                          <button
                            onClick={() => setLpEditorDevice('desktop')}
                            className={`px-3 py-1 rounded transition cursor-pointer ${
                              lpEditorDevice === 'desktop' ? 'bg-[#0C3243] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            💻 Desktop
                          </button>
                          <button
                            onClick={() => setLpEditorDevice('mobile')}
                            className={`px-3 py-1 rounded transition cursor-pointer ${
                              lpEditorDevice === 'mobile' ? 'bg-[#0C3243] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            📱 Mobile
                          </button>
                        </div>

                        <button
                          onClick={() => showToast('Conteúdo dinâmico ativado')}
                          className="text-xs font-bold text-slate-600 hover:text-slate-900 px-2 py-1"
                        >
                          🔀 Conteúdo dinâmico ▾
                        </button>

                        <button
                          onClick={() => setModalOpen('lp-preview')}
                          className="border border-slate-300 px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer flex items-center space-x-1"
                        >
                          <span>▶</span>
                          <span>Pré-visualizar</span>
                        </button>

                        <button
                          onClick={() => {
                            setLandingPages(landingPages.map(lp => lp.id === lpItem.id ? lpItem : lp));
                            showToast(`Rascunho de "${lpItem.title}" salvo com sucesso!`);
                          }}
                          className="text-xs font-bold text-[#008299] hover:underline px-2 py-1"
                        >
                          Salvar
                        </button>

                        <button
                          onClick={() => {
                            setLandingPages(landingPages.map(lp => lp.id === lpItem.id ? { ...lpItem, status: 'Publicada' } : lp));
                            showToast(`Landing Page "${lpItem.title}" salva e publicada com sucesso!`);
                            setTimeout(() => navigateTo('lps'), 400);
                          }}
                          className="bg-[#0C3243] hover:bg-slate-900 text-white px-5 py-1.5 rounded-lg text-xs font-bold shadow-xs transition cursor-pointer"
                        >
                          Avançar
                        </button>
                      </div>
                    </div>

                    {/* Área Principal do Editor (Faixa Ciano Lateral + Painel + Canvas) */}
                    <div className="flex-1 flex overflow-hidden">
                      {/* Faixa Vertical Ciano de Ícones */}
                      <div className="w-14 bg-[#00A4B8] flex flex-col items-center py-4 space-y-4 text-white shrink-0 shadow-md z-20">
                        <button
                          onClick={() => setLpEditorActiveTool('add')}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl transition cursor-pointer ${
                            lpEditorActiveTool === 'add' ? 'bg-[#0C3243] text-white shadow-md' : 'hover:bg-white/20'
                          }`}
                          title="Adicionar componentes (+)"
                        >
                          +
                        </button>

                        <button
                          onClick={() => setLpEditorActiveTool('layers')}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base transition cursor-pointer ${
                            lpEditorActiveTool === 'layers' ? 'bg-[#0C3243] text-white shadow-md' : 'hover:bg-white/20'
                          }`}
                          title="Conteúdo / Camadas"
                        >
                          🗂
                        </button>

                        <button
                          onClick={() => setLpEditorActiveTool('gear')}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base transition cursor-pointer ${
                            lpEditorActiveTool === 'gear' ? 'bg-[#0C3243] text-white shadow-md' : 'hover:bg-white/20'
                          }`}
                          title="Configurações da Página"
                        >
                          ⚙
                        </button>

                        <button
                          onClick={() => setLpEditorActiveTool('selected')}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base transition cursor-pointer ${
                            lpEditorActiveTool === 'selected' ? 'bg-[#0C3243] text-white shadow-md' : 'hover:bg-white/20'
                          }`}
                          title="Componente Selecionado"
                        >
                          🧩
                        </button>
                      </div>

                      {/* Painel Lateral de Configurações / Componentes */}
                      <div className="w-80 bg-white border-r border-slate-200 p-5 overflow-y-auto space-y-5 text-xs shrink-0 shadow-sm z-10">
                        {/* 1. ABA DE CONFIGURAÇÕES (GEAR) */}
                        {lpEditorActiveTool === 'gear' && (
                          <div className="space-y-5">
                            <h3 className="font-extrabold text-sm text-[#0C3243]">Editar Landing Page</h3>

                            {/* Informações Básicas Accordion */}
                            <div className="space-y-3">
                              <div className="font-bold text-slate-700 flex items-center space-x-1.5 text-xs">
                                <span>📁</span>
                                <span>Informações Básicas</span>
                              </div>
                              <div>
                                <label className="block text-slate-600 font-semibold mb-1">Largura da página</label>
                                <select
                                  value={lpEditorWidth}
                                  onChange={(e) => setLpEditorWidth(e.target.value)}
                                  className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium bg-white"
                                >
                                  <option value="compact">Compacta (960px)</option>
                                  <option value="full">Expandir até a largura total</option>
                                </select>
                              </div>
                              <label className="flex items-center space-x-2 text-slate-600 font-medium cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={lpEditorWidth === 'full'}
                                  onChange={(e) => setLpEditorWidth(e.target.checked ? 'full' : 'compact')}
                                  className="rounded text-[#00A4B8]"
                                />
                                <span>Expandir até a largura total</span>
                              </label>
                            </div>

                            {/* Guias Accordion */}
                            <div className="space-y-2 pt-2 border-t border-slate-100">
                              <div className="font-bold text-slate-700 flex items-center space-x-1.5 text-xs">
                                <span>📁</span>
                                <span>Guias</span>
                              </div>
                              <label className="flex items-center space-x-2 text-slate-600 font-medium cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={lpEditorShowGrids}
                                  onChange={(e) => setLpEditorShowGrids(e.target.checked)}
                                  className="rounded text-[#00A4B8]"
                                />
                                <div>
                                  <div className="font-bold text-slate-800">Mostrar Grids</div>
                                  <div className="text-[10px] text-slate-400">Guia a organização da página.</div>
                                </div>
                              </label>
                            </div>

                            {/* Headline e Títulos */}
                            <div className="space-y-3 pt-2 border-t border-slate-100">
                              <label className="block font-bold text-slate-700">Título Principal (Headline)</label>
                              <textarea
                                rows="3"
                                value={lpItem.headline || lpItem.title}
                                onChange={(e) => setSelectedLp({ ...lpItem, headline: e.target.value })}
                                className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                              />
                            </div>

                            {/* Tag do Evento */}
                            <div className="space-y-2">
                              <label className="block font-bold text-slate-700">Etiqueta do Evento</label>
                              <input
                                type="text"
                                value={lpItem.eventTag || '2° ENCONTRO DE CONTADORES'}
                                onChange={(e) => setSelectedLp({ ...lpItem, eventTag: e.target.value })}
                                className="w-full border border-slate-300 rounded-lg p-2 text-xs focus:outline-none"
                              />
                            </div>

                            {/* Data e Local do Evento */}
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block font-bold text-slate-700 mb-1">Data</label>
                                <input
                                  type="text"
                                  value={lpItem.eventDate || '17/11/2026'}
                                  onChange={(e) => setSelectedLp({ ...lpItem, eventDate: e.target.value })}
                                  className="w-full border border-slate-300 rounded-lg p-2 text-xs font-bold"
                                />
                              </div>
                              <div>
                                <label className="block font-bold text-slate-700 mb-1">Horário</label>
                                <input
                                  type="text"
                                  value={lpItem.eventTime || '14h00'}
                                  onChange={(e) => setSelectedLp({ ...lpItem, eventTime: e.target.value })}
                                  className="w-full border border-slate-300 rounded-lg p-2 text-xs"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block font-bold text-slate-700 mb-1">Localização</label>
                              <input
                                type="text"
                                value={lpItem.eventLocation || 'Rua Caraguatatuba n°17 Centro - Guarulhos'}
                                onChange={(e) => setSelectedLp({ ...lpItem, eventLocation: e.target.value })}
                                className="w-full border border-slate-300 rounded-lg p-2 text-xs"
                              />
                            </div>

                            {/* Texto do Botão CTA */}
                            <div className="space-y-2">
                              <label className="block font-bold text-slate-700">Texto do Botão CTA</label>
                              <input
                                type="text"
                                value={lpItem.ctaText || 'FAZER INSCRIÇÃO'}
                                onChange={(e) => setSelectedLp({ ...lpItem, ctaText: e.target.value })}
                                className="w-full border border-slate-300 rounded-lg p-2 text-xs font-bold focus:outline-none"
                              />
                            </div>
                          </div>
                        )}

                        {/* 2. ABA DE ADICIONAR COMPONENTES (+) */}
                        {lpEditorActiveTool === 'add' && (
                          <div className="space-y-4">
                            <h3 className="font-extrabold text-sm text-[#0C3243]">Componentes</h3>
                            <div className="grid grid-cols-2 gap-2.5">
                              {[
                                { name: 'Seção', icon: '◫' },
                                { name: 'Linha', icon: '☰' },
                                { name: 'Coluna', icon: '❚❚' },
                                { name: 'Caixa', icon: '▢' },
                                { name: 'Texto', icon: 'T' },
                                { name: 'Botão (CTA)', icon: '▭' },
                                { name: 'Imagem', icon: '🖼' },
                                { name: 'Redes Sociais', icon: '🔗' },
                                { name: 'Contador', icon: '⏱' },
                                { name: 'Vídeo', icon: '▶' },
                                { name: 'Menu (BETA)', icon: '≡' },
                                { name: 'HTML', icon: '</>' },
                              ].map((comp) => (
                                <button
                                  key={comp.name}
                                  onClick={() => showToast(`Componente "${comp.name}" adicionado à página.`)}
                                  className="p-3 bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-[#00A4B8] rounded-xl text-center flex flex-col items-center space-y-1 transition cursor-pointer"
                                >
                                  <span className="text-xl text-[#00A4B8]">{comp.icon}</span>
                                  <span className="font-bold text-[11px] text-slate-700">{comp.name}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 3. ABA DE CONTEÚDO / CAMADAS */}
                        {lpEditorActiveTool === 'layers' && (
                          <div className="space-y-3">
                            <h3 className="font-extrabold text-sm text-[#0C3243]">Estrutura da Página</h3>
                            <div className="space-y-1 font-mono text-xs text-slate-700">
                              <div className="p-2 bg-slate-100 rounded">▾ Seção 1: Cabeçalho Sincomércio</div>
                              <div className="p-2 bg-slate-100 rounded">▾ Seção 2: Hero Banner com Overlay</div>
                              <div className="pl-4 py-1 text-slate-500">├ Coluna Esquerda: Informações do Encontro</div>
                              <div className="pl-4 py-1 text-slate-500">└ Coluna Direita: Card de Inscrição</div>
                              <div className="p-2 bg-slate-100 rounded">▾ Seção 3: Rodapé e LGPD</div>
                            </div>
                          </div>
                        )}

                        {/* 4. ABA DE COMPONENTE SELECIONADO */}
                        {lpEditorActiveTool === 'selected' && (
                          <div className="space-y-4">
                            <h3 className="font-extrabold text-sm text-[#0C3243]">Propriedades do Elemento</h3>
                            <div>
                              <label className="block text-slate-600 font-semibold mb-1">Elemento Selecionado</label>
                              <div className="font-bold text-slate-800 bg-slate-100 p-2 rounded">Formulário de Inscrição Oficial</div>
                            </div>
                            <div>
                              <label className="block text-slate-600 font-semibold mb-1">Título do Formulário</label>
                              <input
                                type="text"
                                value={lpItem.formTitle || 'Faça sua inscrição!'}
                                onChange={(e) => setSelectedLp({ ...lpItem, formTitle: e.target.value })}
                                className="w-full border border-slate-300 rounded p-2 text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-slate-600 font-semibold mb-1">Aviso de Vagas</label>
                              <input
                                type="text"
                                value={lpItem.formNotice || 'Somente 40 vagas'}
                                onChange={(e) => setSelectedLp({ ...lpItem, formNotice: e.target.value })}
                                className="w-full border border-slate-300 rounded p-2 text-xs"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Canvas Central de Visualização ao Vivo (1:1 com final_step_370.png) */}
                      <div className="flex-1 overflow-y-auto p-6 flex items-start justify-center bg-[#0f172a]/95">
                        <div
                          className={`bg-[#0C3243] rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 border border-slate-700 text-white relative ${
                            lpEditorDevice === 'mobile' ? 'w-[375px]' : lpEditorWidth === 'compact' ? 'w-full max-w-[960px]' : 'w-full max-w-6xl'
                          }`}
                        >
                          {/* Grid Overlay se ativado */}
                          {lpEditorShowGrids && (
                            <div className="absolute inset-0 pointer-events-none grid grid-cols-12 gap-2 opacity-15 border border-dashed border-cyan-400 z-30">
                              {Array.from({ length: 12 }).map((_, i) => (
                                <div key={i} className="bg-cyan-500/20 border-r border-cyan-400/30"></div>
                              ))}
                            </div>
                          )}

                          {/* Cabeçalho da Entidade Sindical */}
                          <div className="bg-[#092634] px-8 py-5 flex items-center justify-between border-b border-white/10">
                            <div className="flex items-center space-x-3">
                              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center font-bold text-white text-base">
                                🏢
                              </div>
                              <div>
                                <div className="font-black text-sm tracking-widest text-white uppercase">SINCOMERCIO</div>
                                <div className="text-[10px] text-cyan-300 tracking-wider">FecomercioSP REGIONAL GUARULHOS</div>
                              </div>
                            </div>
                            <span className="text-[11px] text-white/60 font-semibold">Oficial Sincomércio</span>
                          </div>

                          {/* Hero Section com o Encontro de Contadores */}
                          <div className="p-8 md:p-12 relative overflow-hidden bg-radial from-[#124258] to-[#0C3243]">
                            <div className={`grid ${lpEditorDevice === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-12'} gap-8 items-start`}>
                              {/* Coluna Esquerda: Headline e Detalhes do Evento */}
                              <div className={`${lpEditorDevice === 'mobile' ? 'col-span-1' : 'md:col-span-7'} space-y-5`}>
                                <div className="inline-block bg-[#f97316] text-white font-extrabold text-xs px-3 py-1 rounded-md uppercase tracking-wide">
                                  {lpItem.eventTag || '2° ENCONTRO DE CONTADORES'}
                                </div>

                                <h2 className="text-2xl md:text-3xl font-black leading-tight text-white">
                                  {lpItem.headline || 'Orientações sobre jornada de trabalho 5x2 no comércio varejista'}
                                </h2>

                                {/* Badge de Data */}
                                <div>
                                  <span className="inline-block bg-[#f97316] text-white font-black text-lg px-4 py-1.5 rounded-lg shadow-sm">
                                    {lpItem.eventDate || '17/11/2026'}
                                  </span>
                                </div>

                                {/* Informações de Horário e Local */}
                                <div className="space-y-1.5 text-xs text-slate-200">
                                  <div><strong>Horário:</strong> {lpItem.eventTime || '14h00'}</div>
                                  <div><strong>Local:</strong> {lpItem.eventLocation || 'Rua Caraguatatuba n°17 Centro - Guarulhos'}</div>
                                  <div className="text-cyan-300 font-semibold">Estacionamento próprio no local!</div>
                                </div>

                                {/* Caixa de Alerta Vermelha */}
                                <div className="bg-[#b91c1c] text-white font-bold p-3 rounded-lg text-xs shadow-sm leading-snug">
                                  {lpItem.eventNotice || 'A participação será confirmada por e-mail, no dia 16/11/2026 (segunda-feira).'}
                                </div>
                              </div>

                              {/* Coluna Direita: Card de Inscrição Oficial */}
                              <div className={`${lpEditorDevice === 'mobile' ? 'col-span-1' : 'md:col-span-5'}`}>
                                <div className="bg-[#092634] border border-white/20 rounded-2xl p-6 shadow-2xl space-y-4">
                                  <div className="text-center space-y-1 pb-2 border-b border-white/10">
                                    <h3 className="text-xl font-black text-white">{lpItem.formTitle || 'Faça sua inscrição!'}</h3>
                                    <div className="text-xs font-extrabold text-[#f97316] uppercase tracking-wider">
                                      {lpItem.formSubtitle || 'VAGAS LIMITADAS'}
                                    </div>
                                    <div className="text-[11px] text-[#f97316] font-bold">
                                      {lpItem.formNotice || 'Somente 40 vagas'}
                                    </div>
                                  </div>

                                  <div className="space-y-3 text-xs">
                                    <div>
                                      <label className="block text-slate-300 font-bold mb-1">Nome*</label>
                                      <input type="text" placeholder="Nome completo" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none" />
                                    </div>
                                    <div>
                                      <label className="block text-slate-300 font-bold mb-1">Email*</label>
                                      <input type="email" placeholder="seuemail@empresa.com.br" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none" />
                                    </div>
                                    <div>
                                      <label className="block text-slate-300 font-bold mb-1">Empresa*</label>
                                      <input type="text" placeholder="Razão Social ou Nome Fantasia" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none" />
                                    </div>
                                    <div>
                                      <label className="block text-slate-300 font-bold mb-1">CNPJ</label>
                                      <input type="text" placeholder="00.000.000/0000-00" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none" />
                                    </div>
                                    <div>
                                      <label className="block text-slate-300 font-bold mb-1">1 + 1 = ?*</label>
                                      <input type="text" placeholder="2" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none" />
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => showToast('Simulação: Inscrição submetida no Encontro de Contadores!')}
                                      className="w-full bg-[#f97316] hover:bg-orange-600 text-white font-black text-sm py-3 rounded-xl shadow-lg transition cursor-pointer uppercase tracking-wider"
                                    >
                                      {lpItem.ctaText || 'FAZER INSCRIÇÃO'}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Rodapé Oficial da Landing Page */}
                          <div className="bg-[#071c27] px-8 py-4 text-center text-[11px] text-slate-400 border-t border-white/10">
                            © 2026 Sincomércio Guarulhos · FecomercioSP · Termos de Uso e Política de Privacidade
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}'''

if __name__ == '__main__':
    jsx = get_lp_jsx()
    print("JSX length:", len(jsx))
