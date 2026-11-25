# -*- coding: utf-8 -*-
import sys

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Localizar o bloco de Landing Pages
start_marker = "{/* TELA: LANDING PAGES (CONVERSÃO) */}"
end_marker = "{/* TELA: FORMULÁRIOS INCORPORÁVEIS */}"

start_pos = content.find(start_marker)
end_pos = content.find(end_marker)

if start_pos == -1 or end_pos == -1:
    print(f"ERRO: Marcadores não encontrados! start: {start_pos}, end: {end_pos}")
    sys.exit(1)

# Encontrar o início da linha de start_marker
line_start = content.rfind('\n', 0, start_pos) + 1
# Encontrar onde fecha o bloco antes de end_marker
line_end = content.rfind('{/* ======================================================== */}', start_pos, end_pos)
if line_end == -1:
    line_end = end_pos

new_lps_content = """{/* TELA: LANDING PAGES (LISTAGEM COM AÇÕES 100% FUNCIONAIS) */}
              {/* ======================================================== */}
              {currentRoute === 'lps' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Conversão</div>
                      <h1 className="text-2xl font-extrabold text-[#002238]">Landing Pages</h1>
                    </div>
                    <button
                      onClick={() => navigateTo('new-lp-page')}
                      className="bg-[#0082c4] hover:bg-sky-700 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition flex items-center space-x-2 shadow-sm cursor-pointer"
                    >
                      <span className="text-base font-black">+</span>
                      <span>Criar Landing Page</span>
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                        <tr>
                          <th className="py-3.5 px-4">Nome da Landing Page</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-4">Visitantes</th>
                          <th className="py-3.5 px-4">Conversões</th>
                          <th className="py-3.5 px-4">Taxa de Conversão</th>
                          <th className="py-3.5 px-4 text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-xs">
                        {landingPages.map((lp) => (
                          <tr key={lp.id} className="hover:bg-slate-50/80 transition">
                            <td className="py-4 px-4">
                              <div
                                onClick={() => { setSelectedLp(lp); setModalOpen('lp-preview'); }}
                                className="font-bold text-sm text-[#0077b6] hover:underline cursor-pointer"
                              >
                                {lp.title}
                              </div>
                              <div className="text-xs text-slate-400 font-mono mt-0.5">/{lp.slug}</div>
                            </td>
                            <td className="py-4 px-4">
                              <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full uppercase ${lp.status === 'Publicada' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'}`}>
                                {lp.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 font-bold text-slate-700">{lp.visitors.toLocaleString('pt-BR')}</td>
                            <td className="py-4 px-4 font-extrabold text-emerald-700">{lp.conversions}</td>
                            <td className="py-4 px-4 font-bold text-[#0082c4]">{lp.rate}</td>
                            
                            {/* COLUNA DE AÇÕES COM BOTÕES 100% REAIS E FUNCIONAIS */}
                            <td className="py-4 px-4 text-right space-x-1.5">
                              <button
                                onClick={() => {
                                  setSelectedLp(lp);
                                  setModalOpen('lp-preview');
                                }}
                                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-md transition cursor-pointer"
                                title="Visualizar Landing Page publicada"
                              >
                                Ver
                              </button>
                              
                              <button
                                onClick={() => {
                                  setSelectedLp(lp);
                                  navigateTo('lp-editor');
                                }}
                                className="px-3 py-1.5 bg-sky-50 text-[#0077b6] hover:bg-sky-100 font-bold rounded-md transition cursor-pointer"
                                title="Abrir no editor visual de conteúdo"
                              >
                                Editar
                              </button>

                              <button
                                onClick={() => {
                                  const duplicated = {
                                    ...lp,
                                    id: `lp-${Date.now()}`,
                                    title: `${lp.title} (Cópia)`,
                                    slug: `${lp.slug}-copia`,
                                    visitors: 0,
                                    conversions: 0,
                                    rate: '0,00%',
                                    date: 'Hoje'
                                  };
                                  setLandingPages([duplicated, ...landingPages]);
                                  showToast(`Landing Page duplicada com sucesso: "${duplicated.title}"!`);
                                }}
                                className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-md transition cursor-pointer"
                                title="Duplicar esta Landing Page"
                              >
                                📋
                              </button>

                              <button
                                onClick={() => {
                                  if (confirm(`Tem certeza que deseja excluir a Landing Page "${lp.title}"?`)) {
                                    setLandingPages(landingPages.filter(item => item.id !== lp.id));
                                    showToast(`Landing Page "${lp.title}" excluída com sucesso.`);
                                  }
                                }}
                                className="px-2 py-1.5 text-red-500 hover:bg-red-50 hover:text-red-700 font-bold rounded-md transition cursor-pointer"
                                title="Excluir Landing Page"
                              >
                                🗑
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
              {/* TELA: PÁGINA COMPLETA DE CRIAR LANDING PAGE (/landing-pages/nova 1:1) */}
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
                        <h1 className="text-2xl font-extrabold text-[#002238]">Escolha um Modelo de Landing Page</h1>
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
                            ? 'bg-[#002238] text-white shadow-xs'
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
                          {/* Top Mockup Visual com a Cor do Tema */}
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

                          {/* Detalhes do Template */}
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div>
                              <h4 className="font-bold text-sm text-[#002238] group-hover:text-[#0082c4] transition">
                                {tpl.name}
                              </h4>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                {tpl.desc}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                              <button
                                onClick={() => {
                                  setSelectedLp({
                                    id: `lp-${Date.now()}`,
                                    title: tpl.headline,
                                    slug: tpl.name.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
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
                                    slug: tpl.name.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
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
              {/* TELA: EDITOR VISUAL DE LANDING PAGE (/lp-editor) */}
              {/* ======================================================== */}
              {currentRoute === 'lp-editor' && selectedLp && (
                <div className="flex-1 flex flex-col h-full bg-slate-100 overflow-hidden text-slate-800">
                  {/* Topbar do Editor */}
                  <div className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 shadow-xs">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => navigateTo('lps')}
                        className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                      >
                        ← Sair do Editor
                      </button>
                      <span className="text-slate-300">|</span>
                      <div>
                        <div className="font-extrabold text-sm text-[#002238]">{selectedLp.title}</div>
                        <div className="text-[11px] text-slate-400 font-mono">conteudo.sincomercioguarulhos.com.br/{selectedLp.slug}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      {/* Alternador Desktop / Mobile */}
                      <div className="bg-slate-100 p-1 rounded-lg flex space-x-1 text-xs font-bold">
                        <button
                          onClick={() => setLpEditorDevice('desktop')}
                          className={`px-3 py-1 rounded transition cursor-pointer ${lpEditorDevice === 'desktop' ? 'bg-white text-[#002238] shadow-xs' : 'text-slate-500'}`}
                        >
                          💻 Desktop
                        </button>
                        <button
                          onClick={() => setLpEditorDevice('mobile')}
                          className={`px-3 py-1 rounded transition cursor-pointer ${lpEditorDevice === 'mobile' ? 'bg-white text-[#002238] shadow-xs' : 'text-slate-500'}`}
                        >
                          📱 Mobile
                        </button>
                      </div>

                      <button
                        onClick={() => setModalOpen('lp-preview')}
                        className="border border-slate-300 px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        👁 Pré-visualizar
                      </button>

                      <button
                        onClick={() => {
                          setLandingPages(landingPages.map(lp => lp.id === selectedLp.id ? selectedLp : lp));
                          showToast(`Landing Page "${selectedLp.title}" salva e publicada com sucesso!`);
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-1.5 rounded-lg text-xs font-bold shadow-xs transition cursor-pointer"
                      >
                        ✓ Salvar e Publicar
                      </button>
                    </div>
                  </div>

                  {/* Área de Trabalho do Editor */}
                  <div className="flex-1 flex overflow-hidden">
                    {/* Painel Lateral Esquerdo de Configuração de Elementos */}
                    <div className="w-80 bg-white border-r border-slate-200 p-6 overflow-y-auto space-y-5 text-xs">
                      <h3 className="font-bold text-sm text-[#002238] uppercase tracking-wide">Propriedades da Página</h3>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Título Principal (Headline)</label>
                        <input
                          type="text"
                          value={selectedLp.title}
                          onChange={(e) => setSelectedLp({ ...selectedLp, title: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00c5ff]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Caminho da URL (Slug)</label>
                        <input
                          type="text"
                          value={selectedLp.slug}
                          onChange={(e) => setSelectedLp({ ...selectedLp, slug: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-mono focus:outline-none focus:border-[#00c5ff]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Texto da Chamada de Ação (Botão CTA)</label>
                        <input
                          type="text"
                          defaultValue={selectedLp.ctaText || "Quero Participar Gratuitamente"}
                          onChange={(e) => setSelectedLp({ ...selectedLp, ctaText: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00c5ff]"
                        />
                      </div>

                      <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl space-y-1">
                        <div className="font-bold text-sky-900">Configuração de Formulário</div>
                        <div className="text-[11px] text-sky-700">Campos inclusos: Nome Completo, E-mail Corporativo, Empresa e Telefone.</div>
                      </div>

                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1">
                        <div className="font-bold text-emerald-900">Ação Pós-Conversão</div>
                        <div className="text-[11px] text-emerald-700">Exibir mensagem de confirmação e disparar fluxo de automação.</div>
                      </div>
                    </div>

                    {/* Canvas Central de Visualização ao Vivo */}
                    <div className="flex-1 overflow-y-auto p-8 flex items-center justify-center">
                      <div
                        className={`bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 border border-slate-200 ${
                          lpEditorDevice === 'mobile' ? 'w-[375px]' : 'w-full max-w-4xl'
                        }`}
                      >
                        {/* Header da Landing Page */}
                        <div
                          style={{ backgroundColor: selectedLp.themeColor || '#002238' }}
                          className="p-10 text-white text-center space-y-4"
                        >
                          <div className="inline-block bg-white/20 text-white font-extrabold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                            Sincomércio Guarulhos Oficial
                          </div>
                          <h1 className="text-3xl font-extrabold leading-tight">
                            {selectedLp.title}
                          </h1>
                          <p className="text-sm opacity-90 max-w-xl mx-auto">
                            Preencha o formulário abaixo para garantir o credenciamento e acesso exclusivo aos benefícios sindicais.
                          </p>
                        </div>

                        {/* Formulário Interativo Central */}
                        <div className="p-8 max-w-lg mx-auto space-y-4 text-xs">
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Nome Completo *</label>
                            <input type="text" placeholder="Seu nome aqui" className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:outline-none" />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">E-mail Corporativo *</label>
                            <input type="email" placeholder="seuemail@empresa.com.br" className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:outline-none" />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Empresa / Razão Social *</label>
                            <input type="text" placeholder="Nome da empresa" className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:outline-none" />
                          </div>
                          <button
                            onClick={() => showToast("Simulação de conversão: Formulário submetido com sucesso!")}
                            style={{ backgroundColor: selectedLp.themeColor || '#0082c4' }}
                            className="w-full text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md transition hover:opacity-90 cursor-pointer"
                          >
                            {selectedLp.ctaText || "Quero Participar Gratuitamente"}
                          </button>
                        </div>

                        <div className="p-4 bg-slate-50 border-t border-slate-100 text-center text-[11px] text-slate-400">
                          © 2026 Sincomércio Guarulhos · Termos de Uso e Proteção de Dados (LGPD)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              """

content = content[:line_start] + new_lps_content + content[line_end:]
print("Seção de Landing Pages substituída com sucesso.")

# 2. Adicionar o modal lp-preview de tela cheia se ainda não existir
if "modalOpen === 'lp-preview'" not in content:
    modal_anchor = "{/* 1. MODAL: INSERIR LEAD */}"
    new_preview_modal = """{/* MODAL: PRÉ-VISUALIZAÇÃO COMPLETA DE LANDING PAGE */}
          {modalOpen === 'lp-preview' && selectedLp && (
            <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModalOpen(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden border border-slate-200" onClick={(e) => e.stopPropagation()}>
                <div className="p-4 bg-slate-800 text-white flex items-center justify-between sticky top-0 z-20">
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="font-bold text-emerald-400">● Ao Vivo:</span>
                    <span className="font-mono text-slate-300">conteudo.sincomercioguarulhos.com.br/{selectedLp.slug}</span>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-white hover:text-slate-300 font-bold px-2 py-1">✕ Fechar</button>
                </div>

                <div style={{ backgroundColor: selectedLp.themeColor || '#002238' }} className="p-12 text-white text-center space-y-4">
                  <span className="bg-white/20 text-white font-extrabold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                    Sincomércio Guarulhos Oficial
                  </span>
                  <h1 className="text-3xl font-extrabold">{selectedLp.title}</h1>
                  <p className="text-sm opacity-90 max-w-xl mx-auto">
                    Preencha o formulário abaixo para garantir seu credenciamento oficial.
                  </p>
                </div>

                <div className="p-8 max-w-lg mx-auto space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome Completo *</label>
                    <input type="text" placeholder="Seu nome" className="w-full border border-slate-300 rounded-lg p-3 text-sm" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">E-mail Corporativo *</label>
                    <input type="email" placeholder="seuemail@empresa.com.br" className="w-full border border-slate-300 rounded-lg p-3 text-sm" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Empresa / Razão Social *</label>
                    <input type="text" placeholder="Nome da empresa" className="w-full border border-slate-300 rounded-lg p-3 text-sm" />
                  </div>
                  <button
                    onClick={() => {
                      showToast("Lead convertido na Landing Page com sucesso!");
                      setModalOpen(null);
                    }}
                    style={{ backgroundColor: selectedLp.themeColor || '#0082c4' }}
                    className="w-full text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md transition hover:opacity-90 cursor-pointer"
                  >
                    {selectedLp.ctaText || "Concluir Inscrição"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 1. MODAL: INSERIR LEAD */}"""

    if modal_anchor in content:
        content = content.replace(modal_anchor, new_preview_modal, 1)
        print("Modal lp-preview adicionado com sucesso.")

with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Arquivo atualizado com sucesso!")
