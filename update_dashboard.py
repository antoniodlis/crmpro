# -*- coding: utf-8 -*-
import sys

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Inserir estados da Dashboard
state_anchor = "const [editingGroup, setEditingGroup] = useState(null);"
new_states = """const [editingGroup, setEditingGroup] = useState(null);

      // Estado do Dashboard Oficial RD Station Marketing (1:1)
      const [dashboardPeriod, setDashboardPeriod] = useState('novembro 2026');
      const [showPeriodPicker, setShowPeriodPicker] = useState(false);
      const [activeFunnelStage, setActiveFunnelStage] = useState('leads'); // 'visitantes', 'leads', 'leadsQualificados', 'oportunidades', 'vendas'
      const [funnelDrawer, setFunnelDrawer] = useState(null); // 'etapas', 'metas', null
      const [funnelStagesConfig, setFunnelStagesConfig] = useState({
        visitantes: true,
        leads: true,
        leadsQualificados: false,
        oportunidades: false,
        vendas: false,
      });
      const [funnelGoals, setFunnelGoals] = useState({
        visitantes: 250,
        leads: 100,
        leadsQualificados: 40,
        oportunidades: 15,
        vendas: 5,
      });"""

if state_anchor in content:
    content = content.replace(state_anchor, new_states, 1)
    print("Estados da Dashboard inseridos com sucesso.")
else:
    print("ERRO: Âncora de estados não encontrada!")
    sys.exit(1)

# 2. Inserir leads extras na base de leads para preencher o carrossel de 6 cards
lead_anchor = """          timeline: [
            { id: 't41', type: 'conversion', title: 'Venda Fechada: Adesão Completa', date: '16/11/2026 às 14:00', desc: 'Valor: R$ 4.800,00' }
          ]
        }
      ]);"""

extra_leads = """          timeline: [
            { id: 't41', type: 'conversion', title: 'Venda Fechada: Adesão Completa', date: '16/11/2026 às 14:00', desc: 'Valor: R$ 4.800,00' }
          ]
        },
        {
          id: 'lead-5',
          name: 'Claudinei Santos',
          email: 'claudinei.santos@comercialsp.com.br',
          phone: '+55 (11) 94433-2211',
          company: 'Comercial Silva & Santos',
          jobTitle: '-',
          stage: 'Lead',
          owner: 'Sem dono',
          profile: 'C',
          score: 20,
          conversions: 2,
          lastConversion: '16/11/2026 às 12:45',
          lastEvent: 'adesao-beneficios-2026',
          tags: ['adesao-beneficios-2026'],
          lgpdConsent: true,
          notes: '',
          timeline: [
            { id: 't51', type: 'conversion', title: 'Converteu no evento: adesao-beneficios-2026', date: '16/11/2026 às 12:45', desc: 'Origem: Busca Orgânica' }
          ]
        },
        {
          id: 'lead-6',
          name: 'MICHELLY SANTOS',
          email: 'michelly.santos@rhbrasil.com.br',
          phone: '+55 (11) 93322-1100',
          company: 'RH Brasil Assessoria Empresarial',
          jobTitle: '-',
          stage: 'Lead',
          owner: 'Sem dono',
          profile: 'B',
          score: 35,
          conversions: 3,
          lastConversion: '16/11/2026 às 11:30',
          lastEvent: 'curso-relacoes-trabalhistas',
          tags: ['curso-relacoes-trabalhistas'],
          lgpdConsent: true,
          notes: '',
          timeline: [
            { id: 't61', type: 'conversion', title: 'Converteu no formulário: curso-relacoes-trabalhistas', date: '16/11/2026 às 11:30', desc: 'Origem: Campanha de Email' }
          ]
        }
      ]);"""

if lead_anchor in content:
    content = content.replace(lead_anchor, extra_leads, 1)
    print("Leads extras inseridos com sucesso.")
else:
    print("AVISO: Âncora de leads extras não encontrada, mantendo base existente.")

# 3. Substituir o bloco atual de currentRoute === 'dashboard'
start_marker = "{/* TELA: DASHBOARD GERAL */}"
end_marker = "{/* TELA: LANDING PAGES (CONVERSÃO) */}"

start_pos = content.find(start_marker)
end_pos = content.find(end_marker)

if start_pos == -1 or end_pos == -1:
    print("ERRO: Marcadores da Dashboard não encontrados!")
    sys.exit(1)

new_dashboard_block = """{/* TELA: DASHBOARD GERAL - IDÊNTICA AO RD STATION MARKETING OFICIAL */}
              {/* ======================================================== */}
              {currentRoute === 'dashboard' && (
                <div className="p-8 max-w-[1360px] mx-auto w-full space-y-6 animate-fadeIn select-none text-slate-800">
                  
                  {/* 1. TOOLBAR SUPERIOR DO DASHBOARD (Período e Ações) */}
                  <div className="flex items-center justify-between pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-bold text-[#002238]">Período</span>
                      
                      {/* Seletor de Período com Popover */}
                      <div className="relative">
                        <button
                          onClick={() => setShowPeriodPicker(!showPeriodPicker)}
                          className="flex items-center space-x-2 border border-slate-300 rounded-lg px-3.5 py-1.5 bg-white text-sm font-semibold text-slate-700 shadow-xs hover:border-slate-400 hover:text-[#002238] transition cursor-pointer"
                        >
                          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                          </svg>
                          <span>{dashboardPeriod}</span>
                        </button>

                        {showPeriodPicker && (
                          <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 p-4 animate-fadeIn">
                            <div className="flex items-center justify-between font-bold text-sm text-[#002238] mb-3 pb-2 border-b border-slate-100">
                              <button onClick={() => showToast('Ano anterior')} className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800">◀</button>
                              <span>2026</span>
                              <button onClick={() => showToast('Próximo ano')} className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800">▶</button>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                              {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map((m, idx) => (
                                <button
                                  key={m}
                                  onClick={() => {
                                    const months = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
                                    setDashboardPeriod(`${months[idx]} 2026`);
                                    setShowPeriodPicker(false);
                                    showToast(`Período alterado para ${months[idx]} 2026`);
                                  }}
                                  className={`py-2 rounded-lg text-center transition ${idx === 10 ? 'bg-[#002238] text-white font-bold' : 'hover:bg-slate-100 text-slate-700'}`}
                                >
                                  {m}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <span className="text-xs text-slate-400 font-normal pl-2">Última atualização em: 16/11/2026</span>
                    </div>

                    {/* Botões de Ação no Canto Direito (Metas, Etapas, Ajuda) */}
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => setFunnelDrawer('metas')}
                        className="p-2 text-[#0082c4] hover:bg-slate-100 rounded-lg transition"
                        title="Metas do Funil"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="9" strokeWidth="2"/>
                          <circle cx="12" cy="12" r="5" strokeWidth="2"/>
                          <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                        </svg>
                      </button>

                      <button
                        onClick={() => setFunnelDrawer('etapas')}
                        className="p-2 text-[#0082c4] hover:bg-slate-100 rounded-lg transition"
                        title="Etapas do Funil"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                        </svg>
                      </button>

                      <button
                        onClick={() => showToast('Central de Conhecimento e Ajuda')}
                        className="p-2 text-[#0082c4] hover:bg-slate-100 rounded-lg transition"
                        title="Ajuda"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* 2. FUNIL DE MARKETING E VENDAS COM CARDS E CONECTORES DE SETA */}
                  <div className="flex items-center gap-3 w-full pt-1">
                    
                    {/* Card 1: VISITANTES */}
                    <div
                      onClick={() => setActiveFunnelStage('visitantes')}
                      className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                        activeFunnelStage === 'visitantes'
                          ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                          : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                      }`}
                    >
                      <div className={`text-xs font-bold uppercase tracking-wider text-center ${activeFunnelStage === 'visitantes' ? 'text-[#002238]' : 'text-slate-500'}`}>
                        VISITANTES
                      </div>
                      <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                        197
                      </div>
                      <div className={`text-xs font-bold flex items-center justify-center space-x-1 ${activeFunnelStage === 'visitantes' ? 'text-[#064e3b]' : 'text-emerald-600'}`}>
                        <span>↑ 2.088,89% (188)</span>
                      </div>
                    </div>

                    {/* Conector Flecha 1 */}
                    <div className="relative shrink-0 flex items-center">
                      <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded-l flex items-center shadow-md">
                        46%
                      </div>
                      <div className="w-0 h-0 border-y-[13px] border-y-transparent border-l-[10px] border-l-black"></div>
                    </div>

                    {/* Card 2: LEADS (ATIVO / SELECIONADO NO SCREENSHOT REAL) */}
                    <div
                      onClick={() => setActiveFunnelStage('leads')}
                      className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                        activeFunnelStage === 'leads'
                          ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                          : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                      }`}
                    >
                      <div className={`text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center space-x-1.5 ${activeFunnelStage === 'leads' ? 'text-[#002238]' : 'text-slate-500'}`}>
                        <span>LEADS</span>
                        <span className="w-3.5 h-3.5 rounded-full bg-black text-white flex items-center justify-center text-[9px] font-bold">i</span>
                      </div>
                      <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                        91
                      </div>
                      <div className={`text-xs font-bold flex items-center justify-center space-x-1 ${activeFunnelStage === 'leads' ? 'text-[#064e3b]' : 'text-emerald-600'}`}>
                        <span>↑ 9.000,00% (90)</span>
                      </div>
                    </div>

                    {/* Card 3: LEADS QUALIFICADOS (Configurável via Gaveta) */}
                    {funnelStagesConfig.leadsQualificados && (
                      <>
                        <div className="relative shrink-0 flex items-center">
                          <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded-l flex items-center shadow-md">
                            32%
                          </div>
                          <div className="w-0 h-0 border-y-[13px] border-y-transparent border-l-[10px] border-l-black"></div>
                        </div>
                        <div
                          onClick={() => setActiveFunnelStage('leadsQualificados')}
                          className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                            activeFunnelStage === 'leadsQualificados'
                              ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                              : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                          }`}
                        >
                          <div className="text-xs font-bold uppercase tracking-wider text-center text-slate-500">
                            LEADS QUALIFICADOS
                          </div>
                          <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                            29
                          </div>
                          <div className="text-xs font-bold text-emerald-600 text-center">
                            ↑ 120% (15)
                          </div>
                        </div>
                      </>
                    )}

                    {/* Card 4: OPORTUNIDADES (Configurável via Gaveta) */}
                    {funnelStagesConfig.oportunidades && (
                      <>
                        <div className="relative shrink-0 flex items-center">
                          <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded-l flex items-center shadow-md">
                            2,2%
                          </div>
                          <div className="w-0 h-0 border-y-[13px] border-y-transparent border-l-[10px] border-l-black"></div>
                        </div>
                        <div
                          onClick={() => setActiveFunnelStage('oportunidades')}
                          className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                            activeFunnelStage === 'oportunidades'
                              ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                              : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                          }`}
                        >
                          <div className="text-xs font-bold uppercase tracking-wider text-center text-slate-500">
                            OPORTUNIDADES
                          </div>
                          <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                            2
                          </div>
                          <div className="text-xs font-bold text-emerald-600 text-center">
                            ↑ 100% (1)
                          </div>
                        </div>
                      </>
                    )}

                    {/* Card 5: VENDAS (Configurável via Gaveta) */}
                    {funnelStagesConfig.vendas && (
                      <>
                        <div className="relative shrink-0 flex items-center">
                          <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded-l flex items-center shadow-md">
                            0,0%
                          </div>
                          <div className="w-0 h-0 border-y-[13px] border-y-transparent border-l-[10px] border-l-black"></div>
                        </div>
                        <div
                          onClick={() => setActiveFunnelStage('vendas')}
                          className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                            activeFunnelStage === 'vendas'
                              ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                              : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                          }`}
                        >
                          <div className="text-xs font-bold uppercase tracking-wider text-center text-slate-500">
                            VENDAS
                          </div>
                          <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                            0
                          </div>
                          <div className="text-xs font-bold text-slate-400 text-center">
                            — 0% (0)
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* 3. SUB-HEADER E GRÁFICO COMPARATIVO DIÁRIO */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-base font-bold text-[#002238]">
                        {activeFunnelStage === 'leads' ? '27 novos leads' : '45 novos visitantes'}
                      </div>
                      <button
                        onClick={() => navigateTo('leads')}
                        className="text-sm font-semibold text-[#0082c4] hover:underline flex items-center space-x-1"
                      >
                        <span>Mais detalhes de seus Leads</span>
                      </button>
                    </div>

                    {/* Gráfico SVG de Linha Temporal Suavizada (Spline) */}
                    <div className="w-full bg-white border border-slate-100 rounded-2xl p-5 pt-8 relative shadow-2xs">
                      <div className="relative w-full h-[260px]">
                        <svg viewBox="0 0 1000 240" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.22" />
                              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                            </linearGradient>
                            <linearGradient id="grayGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.12" />
                              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>

                          {/* Linhas de Grade Horizontais Y: 0, 32, 64, 95, 127 */}
                          <line x1="45" y1="15" x2="980" y2="15" stroke="#f1f5f9" strokeWidth="1" />
                          <text x="35" y="19" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">127</text>

                          <line x1="45" y1="65" x2="980" y2="65" stroke="#f1f5f9" strokeWidth="1" />
                          <text x="35" y="69" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">95</text>

                          <line x1="45" y1="115" x2="980" y2="115" stroke="#f1f5f9" strokeWidth="1" />
                          <text x="35" y="119" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">64</text>

                          <line x1="45" y1="165" x2="980" y2="165" stroke="#f1f5f9" strokeWidth="1" />
                          <text x="35" y="169" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">32</text>

                          <line x1="45" y1="215" x2="980" y2="215" stroke="#e2e8f0" strokeWidth="1" />
                          <text x="35" y="219" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">0</text>

                          {/* Linha de Meta Horizontal (Verde) */}
                          <line x1="45" y1="58" x2="980" y2="58" stroke="#22c55e" strokeWidth="2.5" />

                          {/* Curva de Outubro (Tracejada Cinza cobrindo o mês todo) */}
                          <path
                            d="M 45 215 Q 150 215, 300 215 T 580 180 T 700 115 T 800 115 T 900 20 T 980 15 L 980 215 L 45 215 Z"
                            fill="url(#grayGradient)"
                          />
                          <path
                            d="M 45 215 Q 150 215, 300 215 T 580 180 T 700 115 T 800 115 T 900 20 T 980 15"
                            fill="none"
                            stroke="#94a3b8"
                            strokeWidth="2"
                            strokeDasharray="4,4"
                          />

                          {/* Linha Vertical Pontilhada de "Ontem: 16/11" no dia 16 */}
                          <line x1="540" y1="20" x2="540" y2="215" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />

                          {/* Curva de Novembro (Mês Atual - Roxa até o dia 16) */}
                          <path
                            d="M 45 215 L 340 215 Q 370 210, 400 195 T 450 110 T 510 110 T 540 70 L 540 215 L 45 215 Z"
                            fill="url(#purpleGradient)"
                          />
                          <path
                            d="M 45 215 L 340 215 Q 370 210, 400 195 T 450 110 T 510 110 T 540 70"
                            fill="none"
                            stroke="#8b5cf6"
                            strokeWidth="3"
                          />

                          {/* Ponto de destaque no topo da curva do dia 16 */}
                          <circle cx="540" cy="70" r="4.5" fill="#8b5cf6" stroke="#ffffff" strokeWidth="2" />
                        </svg>

                        {/* Tag Flutuante "Ontem: 16/11" */}
                        <div className="absolute top-0 left-[54%] -translate-x-1/2 bg-white/95 px-2 py-0.5 rounded text-[11px] font-bold text-[#002238] shadow-xs border border-slate-200">
                          Ontem: 16/11
                        </div>
                      </div>

                      {/* Eixo X com Dias do Mês */}
                      <div className="flex justify-between pl-10 pr-3 text-[10px] text-slate-400 mt-2 font-mono">
                        <span>01/11</span><span>02</span><span>03</span><span>04</span><span>05</span><span>06</span><span>07</span><span>08/11</span><span>09</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15/11</span><span className="font-bold text-[#002238]">16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span><span>22/11</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span><span>28</span><span>29/11</span><span>30</span>
                      </div>

                      {/* Legenda do Gráfico */}
                      <div className="flex items-center justify-center space-x-8 mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-600">
                        <div className="flex items-center space-x-2">
                          <span className="w-4 h-0.5 bg-emerald-500 rounded"></span>
                          <span>Meta</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-4 h-0.5 border-b border-dashed border-slate-400"></span>
                          <span>Outubro</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-4 h-0.5 bg-purple-600 rounded"></span>
                          <span>Novembro</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4. CARROSSEL DE ÚLTIMAS CONVERSÕES DE LEADS */}
                  <div className="pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-2xl font-bold text-[#002238]">Últimas conversões de Leads</h2>
                    </div>

                    {/* Cards Horizontais dos Leads */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                      {[
                        { name: 'Silas Ferreira da Silva', job: 'Consultor RH', event: 'curso-relacoes-trabalhistas', time: '17/11/2026 às 00:58', id: 'lead-1' },
                        { name: 'Ana Paula Botelho', job: 'Diretora Financeira', event: 'encontrocontabilidades', time: '16/11/2026 às 16:31', id: 'lead-2' },
                        { name: 'Aline Dias Menandro Hashioko', job: 'Gerente Administrativa', event: 'encontrocontabilidades', time: '16/11/2026 às 15:12', id: 'lead-3' },
                        { name: 'DANIELA BEATRIZ SOUZA', job: 'Supervisora de Operações', event: 'adesao-beneficios-2026', time: '16/11/2026 às 14:00', id: 'lead-4' },
                        { name: 'Claudinei Santos', job: '-', event: 'adesao-beneficios-2026', time: '16/11/2026 às 12:45', id: 'lead-5' },
                        { name: 'MICHELLY SANTOS', job: '-', event: 'curso-relacoes-trabalhistas', time: '16/11/2026 às 11:30', id: 'lead-6' },
                      ].map((l) => (
                        <div
                          key={l.name}
                          onClick={() => { setSelectedLeadId(l.id); navigateTo('lead-detail'); }}
                          className="bg-white border border-slate-200 rounded-xl p-3.5 hover:shadow-md transition cursor-pointer hover:border-[#00c5ff] flex flex-col justify-between group min-h-[135px]"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#0077b6] group-hover:underline truncate" title={l.name}>
                              {l.name}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                              Cargo: {l.job}
                            </div>
                            <div className="text-[10px] text-slate-600 font-mono bg-slate-50 p-1 rounded mt-2 truncate" title={l.event}>
                              {l.event}
                            </div>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-2 pt-2 border-t border-slate-100">
                            {l.time}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Paginação do Carrossel */}
                    <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                      <div>Mostrando os últimos 50 Leads que converteram</div>
                      <div className="flex items-center space-x-4">
                        <button onClick={() => navigateTo('leads')} className="font-bold text-[#0082c4] hover:underline">
                          Visualizar todos
                        </button>
                        <div className="flex items-center space-x-1">
                          <button onClick={() => showToast('Página anterior')} className="px-2.5 py-1 border border-slate-200 rounded text-slate-400 hover:text-slate-700 bg-white shadow-2xs">&lt; Anterior</button>
                          <button onClick={() => showToast('Próxima página')} className="px-2.5 py-1 border border-slate-200 rounded text-slate-700 hover:bg-slate-50 bg-white shadow-2xs">Próximo &gt;</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 5. WIDGETS EM DUAS COLUNAS: ÚLTIMA LANDING PAGE E ÚLTIMO EMAIL MARKETING */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
                    
                    {/* Card Esquerdo: Última Landing Page */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1.5">
                            <h2 className="text-lg font-bold text-[#002238]">Última Landing Page</h2>
                            <span className="text-slate-400 hover:text-slate-600 cursor-pointer text-xs" title="Ajuda">ℹ️</span>
                          </div>
                        </div>
                        <div className="mt-2">
                          <button
                            onClick={() => navigateTo('lps')}
                            className="text-base font-bold text-[#0082c4] hover:underline"
                          >
                            Telemedicina
                          </button>
                          <div className="text-xs text-slate-400 mt-0.5">Criada em 11/09/2026 às 10:28</div>
                        </div>

                        {/* Gráfico de Barras: Visitantes vs Leads */}
                        <div className="mt-6 flex items-end justify-center space-x-16 h-36 pb-4 border-b border-slate-100">
                          <div className="flex flex-col items-center">
                            <span className="text-xs font-bold text-purple-700 mb-1">3</span>
                            <div className="w-12 bg-purple-600 rounded-t-md h-28"></div>
                            <span className="text-xs text-slate-600 mt-2 font-medium">Visitantes</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <span className="text-xs font-bold text-slate-400 mb-1">0</span>
                            <div className="w-12 bg-purple-200 rounded-t-md h-1.5"></div>
                            <span className="text-xs text-slate-600 mt-2 font-medium">Leads</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-400 mt-4 pt-2">
                        <span>Última atualização: 17/11/2026 às 09:39</span>
                        <button onClick={() => navigateTo('lps')} className="font-semibold text-[#0082c4] hover:underline">
                          Ver todas as Landing Pages
                        </button>
                      </div>
                    </div>

                    {/* Card Direito: Último Email Marketing */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1.5">
                            <h2 className="text-lg font-bold text-[#002238]">Último Email Marketing</h2>
                            <span className="text-slate-400 hover:text-slate-600 cursor-pointer text-xs" title="Ajuda">ℹ️</span>
                          </div>
                        </div>
                        <div className="mt-2">
                          <button
                            onClick={() => navigateTo('emails')}
                            className="text-base font-bold text-[#0082c4] hover:underline"
                          >
                            Duplicado de Assembleia Geral 11/11
                          </button>
                          <div className="text-xs text-slate-400 mt-0.5">Criado em 12/11/2026 às 11:00</div>
                        </div>

                        {/* Gráfico Funil do Disparo de E-mail */}
                        <div className="mt-6 flex items-end justify-between px-4 h-36 pb-4 border-b border-slate-100">
                          <div className="flex flex-col items-center flex-1">
                            <span className="text-xs font-bold text-slate-700 mb-1">22.9 mil</span>
                            <div className="w-7 bg-purple-600 rounded-t-xs h-28"></div>
                            <span className="text-[11px] text-slate-600 mt-2 font-medium">Enviados</span>
                          </div>
                          <div className="flex flex-col items-center flex-1">
                            <span className="text-xs font-bold text-slate-700 mb-1">98%</span>
                            <div className="w-7 bg-purple-600 rounded-t-xs h-28"></div>
                            <span className="text-[11px] text-slate-600 mt-2 font-medium">Entregues</span>
                          </div>
                          <div className="flex flex-col items-center flex-1">
                            <span className="text-xs font-bold text-purple-700 mb-1">12%</span>
                            <span className="text-[9px] text-slate-400 mb-0.5">3.535</span>
                            <div className="w-7 bg-purple-500 rounded-t-xs h-12"></div>
                            <span className="text-[11px] text-slate-600 mt-2 font-medium">Abertos</span>
                          </div>
                          <div className="flex flex-col items-center flex-1">
                            <span className="text-xs font-bold text-purple-700 mb-1">1%</span>
                            <span className="text-[9px] text-slate-400 mb-0.5">30</span>
                            <div className="w-7 bg-purple-400 rounded-t-xs h-4"></div>
                            <span className="text-[11px] text-slate-600 mt-2 font-medium">Clicados</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-400 mt-4 pt-2">
                        <span>Última atualização: 17/11/2026 às 13:00</span>
                        <button onClick={() => navigateTo('emails')} className="font-semibold text-[#0082c4] hover:underline">
                          Ver todos os emails
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 6. TABELA: PÁGINAS MAIS ACESSADAS */}
                  <div className="pt-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start pb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-[#002238]">Páginas mais acessadas</h2>
                      <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                        Páginas com o código de monitoramento instalado.
                      </p>
                    </div>

                    <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                            <th className="pb-3 font-semibold">PÁGINAS</th>
                            <th className="pb-3 font-semibold text-right flex items-center justify-end space-x-1">
                              <span>VISUALIZAÇÕES</span>
                              <span className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[9px] font-bold">i</span>
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {[
                            { page: '/assembleiageral', var: '↑ 4,00%', views: '164' },
                            { page: '/encontrocontabilidades', var: '', views: '89' },
                            { page: '/consultoria-juridica', var: '↑ 500,00%', views: '6' },
                            { page: '/descarte-de-pilhas-e-baterias', var: '', views: '5' },
                            { page: '/dr-comercio', var: '↑ 100,00%', views: '4' },
                          ].map((row) => (
                            <tr key={row.page} className="hover:bg-slate-50/70 transition">
                              <td className="py-3.5 font-bold text-[#002238]">
                                {row.page}
                              </td>
                              <td className="py-3.5 text-right font-bold text-[#002238] space-x-2">
                                {row.var && (
                                  <span className="text-xs font-bold text-emerald-600 mr-2">{row.var}</span>
                                )}
                                <span>{row.views}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                        <button
                          onClick={() => showToast('Abrindo relatório analítico completo de páginas')}
                          className="font-bold text-[#0082c4] hover:underline flex items-center space-x-2"
                        >
                          <span className="text-amber-500 font-bold">📊</span>
                          <span>Visualizar relatório completo</span>
                        </button>
                        <div className="text-[11px] text-slate-400 max-w-md text-right leading-relaxed">
                          Últimos dados recebidos do Google Analytics em 16/11/2026 · Caso não haja novos dados disponíveis, esta será a última atualização visível.
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              """

content = content[:start_pos] + new_dashboard_block + content[end_pos:]
print("Bloco da Dashboard substituído com sucesso.")

# 4. Inserir gavetas laterais de Etapas e Metas e o Botão Flutuante de Ajuda antes do fechamento do RDStationApp
app_close_anchor = """          {/* 18. MODAL: MENU DA CONTA (HEADER POPOVER) */}"""

drawers_and_help = """{/* GAVETA LATERAL: ETAPAS DO FUNIL */}
          {funnelDrawer === 'etapas' && (
            <div className="fixed inset-0 z-50 flex justify-end">
              <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-2xs transition-opacity" onClick={() => setFunnelDrawer(null)}></div>
              <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col z-10 animate-fadeIn">
                <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#002238]">Etapas do Funil</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Selecione as etapas que deseja exibir no funil de marketing da dashboard.</p>
                  </div>
                  <button onClick={() => setFunnelDrawer(null)} className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700">✕</button>
                </div>

                <div className="p-6 flex-1 overflow-y-auto space-y-4">
                  <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Visitantes únicos</div>
                      <div className="text-xs text-slate-500">Métrica base de tráfego (obrigatória)</div>
                    </div>
                    <input type="checkbox" checked disabled className="w-5 h-5 accent-[#00c5ff] cursor-not-allowed" />
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Leads</div>
                      <div className="text-xs text-slate-500">Conversões registradas (obrigatória)</div>
                    </div>
                    <input type="checkbox" checked disabled className="w-5 h-5 accent-[#00c5ff] cursor-not-allowed" />
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Leads Qualificados</div>
                      <div className="text-xs text-slate-500">Filtrados por Lead Scoring ou Perfil A/B</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={funnelStagesConfig.leadsQualificados}
                      onChange={(e) => setFunnelStagesConfig({ ...funnelStagesConfig, leadsQualificados: e.target.checked })}
                      className="w-5 h-5 accent-[#00c5ff] cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Oportunidades</div>
                      <div className="text-xs text-slate-500">Integrado com as negociações do RD Station CRM</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={funnelStagesConfig.oportunidades}
                      onChange={(e) => setFunnelStagesConfig({ ...funnelStagesConfig, oportunidades: e.target.checked })}
                      className="w-5 h-5 accent-[#00c5ff] cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Vendas</div>
                      <div className="text-xs text-slate-500">Clientes convertidos com receita faturada</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={funnelStagesConfig.vendas}
                      onChange={(e) => setFunnelStagesConfig({ ...funnelStagesConfig, vendas: e.target.checked })}
                      className="w-5 h-5 accent-[#00c5ff] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="p-6 border-t border-slate-200 flex items-center justify-end space-x-3 bg-slate-50">
                  <button onClick={() => setFunnelDrawer(null)} className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-bold rounded-lg hover:bg-slate-100 transition">
                    Cancelar
                  </button>
                  <button
                    onClick={() => {
                      setFunnelDrawer(null);
                      showToast('Etapas do funil salvas com sucesso!');
                    }}
                    className="px-5 py-2 bg-[#0082c4] hover:bg-[#0073ad] text-white text-sm font-bold rounded-lg shadow transition"
                  >
                    Salvar etapas
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* GAVETA LATERAL: METAS DO FUNIL */}
          {funnelDrawer === 'metas' && (
            <div className="fixed inset-0 z-50 flex justify-end">
              <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-2xs transition-opacity" onClick={() => setFunnelDrawer(null)}></div>
              <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col z-10 animate-fadeIn">
                <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#002238]">Metas do Funil</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Defina as metas mensais para traçar a linha de objetivo no gráfico diário.</p>
                  </div>
                  <button onClick={() => setFunnelDrawer(null)} className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700">✕</button>
                </div>

                <div className="p-6 flex-1 overflow-y-auto space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Meta de Visitantes</label>
                    <input
                      type="number"
                      value={funnelGoals.visitantes}
                      onChange={(e) => setFunnelGoals({ ...funnelGoals, visitantes: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#00c5ff]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Meta de Leads</label>
                    <input
                      type="number"
                      value={funnelGoals.leads}
                      onChange={(e) => setFunnelGoals({ ...funnelGoals, leads: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#00c5ff]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Meta de Oportunidades</label>
                    <input
                      type="number"
                      value={funnelGoals.oportunidades}
                      onChange={(e) => setFunnelGoals({ ...funnelGoals, oportunidades: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#00c5ff]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Meta de Vendas</label>
                    <input
                      type="number"
                      value={funnelGoals.vendas}
                      onChange={(e) => setFunnelGoals({ ...funnelGoals, vendas: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#00c5ff]"
                    />
                  </div>
                </div>

                <div className="p-6 border-t border-slate-200 flex items-center justify-end space-x-3 bg-slate-50">
                  <button onClick={() => setFunnelDrawer(null)} className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-bold rounded-lg hover:bg-slate-100 transition">
                    Cancelar
                  </button>
                  <button
                    onClick={() => {
                      setFunnelDrawer(null);
                      showToast('Metas do funil salvas com sucesso!');
                    }}
                    className="px-5 py-2 bg-[#0082c4] hover:bg-[#0073ad] text-white text-sm font-bold rounded-lg shadow transition"
                  >
                    Salvar metas
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* BOTÃO FLUTUANTE ROXO DE AJUDA OFICIAL */}
          <button
            onClick={() => showToast('Central de Ajuda e Suporte RD Station')}
            className="fixed bottom-6 right-6 z-40 bg-[#8e24aa] hover:bg-[#7b1fa2] text-white font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center space-x-2 transition transform hover:scale-105 cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">?</span>
            <span className="text-sm font-bold">Ajuda</span>
          </button>

          {/* 18. MODAL: MENU DA CONTA (HEADER POPOVER) */}"""

if app_close_anchor in content:
    content = content.replace(app_close_anchor, drawers_and_help, 1)
    print("Gavetas e Botão Flutuante inseridos com sucesso.")
else:
    print("ERRO: Âncora de modais não encontrada!")
    sys.exit(1)

with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Arquivo standalone_crm.html atualizado com sucesso!")
