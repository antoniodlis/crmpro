# -*- coding: utf-8 -*-
import sys

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Inserir novos estados
state_anchor = "const [editingGroup, setEditingGroup] = useState(null);"
new_states = """const [editingGroup, setEditingGroup] = useState(null);

      // Estados de Mídias Sociais, Análise e Configurações
      const [socialTab, setSocialTab] = useState('calendar'); // 'calendar', 'new_post'
      const [newPostText, setNewPostText] = useState('🎉 Novidades no Sincomércio Guarulhos! Confira os novos benefícios corporativos, homologações e convenções para 2026. Clique no link da bio e saiba mais! 🚀💼');
      const [newPostNetworks, setNewPostNetworks] = useState({ instagram: true, facebook: true, linkedin: true });
      const [socialPosts, setSocialPosts] = useState([
        { id: 'sp-1', network: 'Instagram', date: 'Hoje às 14:00', status: 'Publicado', caption: 'Assembleia Geral 2026 - Convocação Oficial', engagement: '142 curtidas · 18 comentários' },
        { id: 'sp-2', network: 'LinkedIn', date: 'Amanhã às 10:00', status: 'Agendado', caption: 'Curso NR-1 de Segurança do Trabalho com certificação', engagement: 'Agendado' },
        { id: 'sp-3', network: 'Facebook', date: '20/11/2026 às 16:30', status: 'Agendado', caption: 'Adesão aos Benefícios Odontológicos e Telemedicina', engagement: 'Agendado' },
      ]);
      const [analyticsPeriod, setAnalyticsPeriod] = useState('Novembro 2026');
      const [analyticsViewType, setAnalyticsViewType] = useState('linha'); // 'linha', 'barra'
      const [settingsTab, setSettingsTab] = useState('geral'); // 'geral', 'usuarios', 'dominios', 'integracoes'
      const [teamUsers, setTeamUsers] = useState([
        { id: 'u-1', name: 'Gestor Sincomércio', email: 'contato@sincomercioguarulhos.com.br', role: 'Administrador Geral', status: 'Ativo' },
        { id: 'u-2', name: 'Consultor Comercial', email: 'vendas@sincomercioguarulhos.com.br', role: 'Vendedor / CRM', status: 'Ativo' },
        { id: 'u-3', name: 'Coordenação de Marketing', email: 'comunicacao@sincomercioguarulhos.com.br', role: 'Marketing', status: 'Ativo' },
      ]);
      const [newUserModal, setNewUserModal] = useState(false);
      const [newUserForm, setNewUserForm] = useState({ name: '', email: '', role: 'Marketing' });"""

if state_anchor in content:
    content = content.replace(state_anchor, new_states, 1)
    print("Novos estados inseridos com sucesso.")
else:
    print("ERRO: state_anchor não encontrado!")
    sys.exit(1)

# 2. Localizar o final da tela CRM para inserir as telas de Mídias Sociais, Análise, Configurações e Higienização
crm_end_anchor = """              {/* ======================================================== */}
              {/* TELA: CRM / FUNIL KANBAN */}"""

# Vamos achar onde fecha a tela do CRM:
crm_pos = content.find(crm_end_anchor)
if crm_pos == -1:
    print("ERRO: crm_end_anchor não encontrado!")
    sys.exit(1)

# Achar o próximo {currentRoute === ou o final de main
closing_main_anchor = "</main>"
main_pos = content.find(closing_main_anchor, crm_pos)
if main_pos == -1:
    print("ERRO: closing_main_anchor não encontrado!")
    sys.exit(1)

new_screens = """
              {/* ======================================================== */}
              {/* TELA: MÍDIAS SOCIAIS (CALENDÁRIO & POSTAGENS 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'social' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Mídias Sociais</div>
                      <h1 className="text-2xl font-extrabold text-[#002238]">Gestão de Redes Sociais & Publicações</h1>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="bg-slate-100 p-1 rounded-lg flex space-x-1">
                        <button
                          onClick={() => setSocialTab('calendar')}
                          className={`px-4 py-1.5 rounded-md text-xs font-bold transition ${socialTab === 'calendar' ? 'bg-white text-[#002238] shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                          📅 Calendário de Publicações
                        </button>
                        <button
                          onClick={() => setSocialTab('new_post')}
                          className={`px-4 py-1.5 rounded-md text-xs font-bold transition ${socialTab === 'new_post' ? 'bg-[#00c5ff] text-[#002238] shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                          + Nova Postagem
                        </button>
                      </div>
                    </div>
                  </div>

                  {socialTab === 'calendar' ? (
                    <div className="space-y-6">
                      {/* Grid de Posts e Calendário */}
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                          <h2 className="text-base font-bold text-[#002238]">Publicações de Novembro 2026</h2>
                          <button
                            onClick={() => setSocialTab('new_post')}
                            className="bg-[#0082c4] hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-lg text-xs shadow-xs transition"
                          >
                            + Agendar Novo Post
                          </button>
                        </div>

                        <div className="divide-y divide-slate-100">
                          {socialPosts.map((post) => (
                            <div key={post.id} className="py-4 flex items-center justify-between hover:bg-slate-50/80 px-2 rounded-lg transition">
                              <div className="flex items-center space-x-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white ${post.network === 'Instagram' ? 'bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600' : post.network === 'LinkedIn' ? 'bg-blue-700' : 'bg-blue-600'}`}>
                                  {post.network[0]}
                                </div>
                                <div>
                                  <div className="font-bold text-sm text-[#002238]">{post.caption}</div>
                                  <div className="text-xs text-slate-400 mt-0.5 flex items-center space-x-2">
                                    <span>Canal: <strong>{post.network}</strong></span>
                                    <span>•</span>
                                    <span>Data: {post.date}</span>
                                    <span>•</span>
                                    <span className="text-emerald-700 font-semibold">{post.engagement}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${post.status === 'Publicado' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-50 text-purple-700 border border-purple-200'}`}>
                                  {post.status}
                                </span>
                                <button onClick={() => showToast(`Exibindo detalhes do post: ${post.caption}`)} className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded font-bold text-xs text-slate-700">
                                  Ver Detalhes
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Editor de Postagem com Live Preview Mockup */
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
                        <h2 className="text-base font-bold text-[#002238]">Compositor de Postagem Oficial</h2>
                        
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">Publicar em quais redes sociais?</label>
                          <div className="flex space-x-4 text-xs font-semibold">
                            <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 p-2.5 rounded-xl hover:bg-slate-100 transition">
                              <input type="checkbox" checked={newPostNetworks.instagram} onChange={(e) => setNewPostNetworks({ ...newPostNetworks, instagram: e.target.checked })} className="accent-[#00c5ff]" />
                              <span>📸 Instagram Feed</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 p-2.5 rounded-xl hover:bg-slate-100 transition">
                              <input type="checkbox" checked={newPostNetworks.facebook} onChange={(e) => setNewPostNetworks({ ...newPostNetworks, facebook: e.target.checked })} className="accent-[#00c5ff]" />
                              <span>📘 Facebook</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 p-2.5 rounded-xl hover:bg-slate-100 transition">
                              <input type="checkbox" checked={newPostNetworks.linkedin} onChange={(e) => setNewPostNetworks({ ...newPostNetworks, linkedin: e.target.checked })} className="accent-[#00c5ff]" />
                              <span>💼 LinkedIn</span>
                            </label>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="block text-xs font-bold text-slate-700">Texto / Legenda da Postagem</label>
                            <button
                              type="button"
                              onClick={() => {
                                setNewPostText("✨ Conheça os novos benefícios exclusivos do Sincomércio Guarulhos para 2026! Planos de saúde coletivos, consultoria jurídica trabalhista e cursos NR com certificado. Garanta o suporte que sua empresa merece. Link na bio! 💼🚀 #SincomercioGuarulhos #VarejoForte #EmpresasSP");
                                showToast("Legenda otimizada gerada pelo Copiloto de IA!");
                              }}
                              className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center space-x-1"
                            >
                              <span>✨ Gerar com IA RD Station</span>
                            </button>
                          </div>
                          <textarea
                            rows="5"
                            value={newPostText}
                            onChange={(e) => setNewPostText(e.target.value)}
                            className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00c5ff]"
                            placeholder="Escreva sua legenda aqui..."
                          ></textarea>
                          <div className="text-right text-[11px] text-slate-400 mt-1">{newPostText.length} / 2.200 caracteres</div>
                        </div>

                        <div className="pt-2 flex items-center justify-end space-x-3 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => {
                              showToast("Rascunho da postagem salvo com sucesso!");
                              setSocialTab('calendar');
                            }}
                            className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50"
                          >
                            Salvar Rascunho
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const newPost = {
                                id: `sp-${Date.now()}`,
                                network: newPostNetworks.instagram ? 'Instagram' : 'LinkedIn',
                                date: 'Agora mesmo',
                                status: 'Publicado',
                                caption: newPostText.slice(0, 45) + '...',
                                engagement: '1 curtida recente'
                              };
                              setSocialPosts([newPost, ...socialPosts]);
                              showToast("Postagem publicada com sucesso em todos os canais selecionados!");
                              setSocialTab('calendar');
                            }}
                            className="bg-[#0082c4] hover:bg-sky-700 text-white font-bold px-6 py-2 rounded-lg text-xs shadow-xs transition"
                          >
                            🚀 Publicar Agora
                          </button>
                        </div>
                      </div>

                      {/* Mockup do Instagram ao Vivo */}
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col items-center">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Pré-visualização ao vivo no Instagram</div>
                        <div className="w-[320px] bg-white border border-slate-300 rounded-2xl shadow-xl overflow-hidden text-xs">
                          <div className="p-3 flex items-center justify-between border-b border-slate-100">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 rounded-full bg-sky-800 text-white flex items-center justify-center font-bold text-xs">SG</div>
                              <div>
                                <div className="font-bold text-slate-900">sincomerciodeguarulhos</div>
                                <div className="text-[10px] text-slate-400">Guarulhos, São Paulo</div>
                              </div>
                            </div>
                            <span className="text-slate-400">•••</span>
                          </div>

                          <div className="w-full h-64 bg-gradient-to-br from-sky-900 to-[#002238] flex items-center justify-center p-6 text-center text-white font-bold">
                            <div>
                              <div className="text-2xl mb-2">🏢</div>
                              <div className="text-sm">Sincomércio Guarulhos</div>
                              <div className="text-[11px] opacity-80 mt-1">Convenções & Benefícios 2026</div>
                            </div>
                          </div>

                          <div className="p-3 space-y-2">
                            <div className="flex items-center justify-between text-base">
                              <div className="flex space-x-3"><span>❤️</span><span>💬</span><span>📤</span></div>
                              <span>🔖</span>
                            </div>
                            <div className="text-[11px]">
                              <strong className="text-slate-900">sincomerciodeguarulhos</strong>{' '}
                              <span className="text-slate-700">{newPostText}</span>
                            </div>
                            <div className="text-[10px] text-slate-400">Há poucos instantes</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: ANÁLISE DE CANAIS & RELATÓRIOS (1:1 COM RD STATION) */}
              {/* ======================================================== */}
              {currentRoute === 'analytics' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Análise</div>
                      <h1 className="text-2xl font-extrabold text-[#002238]">Análise de Performance de Canais</h1>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="border border-slate-300 rounded-lg px-3.5 py-1.5 bg-white text-xs font-semibold text-slate-700 shadow-2xs">
                        📅 {analyticsPeriod}
                      </div>
                      <button onClick={handleExportCSV} className="border border-slate-300 text-slate-700 font-bold px-3 py-1.5 rounded-lg text-xs hover:bg-slate-50 transition">
                        Exportar Relatório CSV
                      </button>
                    </div>
                  </div>

                  {/* 4 Big Numbers */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Visitas Totais</div>
                      <div className="text-3xl font-extrabold text-[#002238] my-1">244</div>
                      <div className="text-xs font-bold text-emerald-600">↑ +12% vs mês anterior</div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Leads Convertidos</div>
                      <div className="text-3xl font-extrabold text-[#002238] my-1">110</div>
                      <div className="text-xs font-bold text-emerald-600">Taxa de Conversão: 45,08%</div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Oportunidades Geradas</div>
                      <div className="text-3xl font-extrabold text-[#002238] my-1">2</div>
                      <div className="text-xs font-bold text-slate-500">Taxa: 1,82%</div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Vendas Fechadas</div>
                      <div className="text-3xl font-extrabold text-[#002238] my-1">0</div>
                      <div className="text-xs font-bold text-slate-400">R$ 0,00 faturados</div>
                    </div>
                  </div>

                  {/* Tabela dos 10 Canais Oficiais do RD Station */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs">
                    <h2 className="text-base font-bold text-[#002238] mb-4">Detalhamento por Canal de Tráfego</h2>
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
                        <tr>
                          <th className="py-3 px-4">Canal</th>
                          <th className="py-3 px-4">Visitas</th>
                          <th className="py-3 px-4">Leads</th>
                          <th className="py-3 px-4">Taxa de Conversão</th>
                          <th className="py-3 px-4">Oportunidades</th>
                          <th className="py-3 px-4 text-right">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {[
                          { canal: 'Tráfego Direto', visitas: 85, leads: 42, taxa: '49,41%', op: 1 },
                          { canal: 'Email Marketing', visitas: 44, leads: 28, taxa: '63,64%', op: 1 },
                          { canal: 'Referências (Sites Parceiros)', visitas: 35, leads: 16, taxa: '45,71%', op: 0 },
                          { canal: 'Redes Sociais (Instagram / Face)', visitas: 30, leads: 12, taxa: '40,00%', op: 0 },
                          { canal: 'Busca Orgânica (Google)', visitas: 24, leads: 8, taxa: '33,33%', op: 0 },
                          { canal: 'Mídia Paga (Google Ads)', visitas: 18, leads: 4, taxa: '22,22%', op: 0 },
                          { canal: 'Display Ads', visitas: 4, leads: 0, taxa: '0,00%', op: 0 },
                          { canal: 'Outras Publicidades', visitas: 2, leads: 0, taxa: '0,00%', op: 0 },
                          { canal: 'Outros Canais', visitas: 2, leads: 0, taxa: '0,00%', op: 0 },
                          { canal: 'Origem Desconhecida', visitas: 0, leads: 0, taxa: '0,00%', op: 0 },
                        ].map((row) => (
                          <tr key={row.canal} className="hover:bg-slate-50/70 transition">
                            <td className="py-3 px-4 font-bold text-[#002238] flex items-center space-x-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#0082c4]"></span>
                              <span>{row.canal}</span>
                            </td>
                            <td className="py-3 px-4 text-slate-700 font-bold">{row.visitas}</td>
                            <td className="py-3 px-4 text-emerald-700 font-extrabold">{row.leads}</td>
                            <td className="py-3 px-4 text-sky-800 font-bold">{row.taxa}</td>
                            <td className="py-3 px-4 text-slate-700">{row.op}</td>
                            <td className="py-3 px-4 text-right">
                              <button onClick={() => showToast(`Filtrando leads de ${row.canal}`)} className="text-[#0082c4] font-bold hover:underline">
                                Ver Leads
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
              {/* TELA: HIGIENIZAÇÃO / VALIDADOR DE EMAIL (NOVO) */}
              {/* ======================================================== */}
              {currentRoute === 'email_validator' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Qualidade da Base</div>
                      <h1 className="text-2xl font-extrabold text-[#002238]">Higienização da Base & Validador de E-mails</h1>
                    </div>
                    <button
                      onClick={() => showToast("Validação e limpeza automática de e-mails concluída!")}
                      className="bg-[#0082c4] hover:bg-sky-700 text-white font-bold px-5 py-2 rounded-lg text-xs shadow-2xs transition"
                    >
                      ✓ Limpar Contatos Inválidos
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white border border-emerald-200 rounded-2xl p-6 shadow-2xs">
                      <div className="text-xs font-bold text-emerald-700 uppercase">E-mails Válidos (Entregáveis)</div>
                      <div className="text-3xl font-extrabold text-emerald-800 my-2">98,4%</div>
                      <div className="text-xs text-slate-500">43.296 contatos com caixa postal ativa e MX comprovado.</div>
                    </div>
                    <div className="bg-white border border-amber-200 rounded-2xl p-6 shadow-2xs">
                      <div className="text-xs font-bold text-amber-700 uppercase">E-mails Suspeitos</div>
                      <div className="text-3xl font-extrabold text-amber-800 my-2">1,2%</div>
                      <div className="text-xs text-slate-500">528 contatos corporativos com proteção rígida de firewall.</div>
                    </div>
                    <div className="bg-white border border-red-200 rounded-2xl p-6 shadow-2xs">
                      <div className="text-xs font-bold text-red-700 uppercase">E-mails Inválidos / Inexistentes</div>
                      <div className="text-3xl font-extrabold text-red-800 my-2">0,4%</div>
                      <div className="text-xs text-slate-500">177 contatos com domínio expirado ou caixa cheia.</div>
                    </div>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: CONFIGURAÇÕES GLOBAIS DA CONTA (1:1 COM RD STATION) */}
              {/* ======================================================== */}
              {currentRoute === 'settings' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Configurações</div>
                      <h1 className="text-2xl font-extrabold text-[#002238]">Configurações da Conta & Domínios</h1>
                    </div>
                    <div className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                      ID da Conta: <strong className="text-sky-800 font-mono">651772</strong>
                    </div>
                  </div>

                  {/* Abas */}
                  <div className="flex border-b border-slate-200 space-x-6 text-sm font-bold">
                    <button
                      onClick={() => setSettingsTab('geral')}
                      className={`pb-2.5 transition ${settingsTab === 'geral' ? 'border-b-2 border-[#00c5ff] text-[#002238]' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Dados Gerais da Empresa
                    </button>
                    <button
                      onClick={() => setSettingsTab('usuarios')}
                      className={`pb-2.5 transition ${settingsTab === 'usuarios' ? 'border-b-2 border-[#00c5ff] text-[#002238]' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Usuários & Permissões ({teamUsers.length})
                    </button>
                    <button
                      onClick={() => setSettingsTab('dominios')}
                      className={`pb-2.5 transition ${settingsTab === 'dominios' ? 'border-b-2 border-[#00c5ff] text-[#002238]' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Domínios & DNS
                    </button>
                    <button
                      onClick={() => setSettingsTab('integracoes')}
                      className={`pb-2.5 transition ${settingsTab === 'integracoes' ? 'border-b-2 border-[#00c5ff] text-[#002238]' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Código de Monitoramento & Integrações
                    </button>
                  </div>

                  {settingsTab === 'geral' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4 max-w-2xl text-xs">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Nome da Conta / Razão Social</label>
                        <input type="text" value={accountName} onChange={(e) => setAccountName(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Site Oficial</label>
                        <input type="text" defaultValue="https://www.sincomercioguarulhos.com.br" className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Fuso Horário</label>
                          <select defaultValue="America/Sao_Paulo" className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold">
                            <option value="America/Sao_Paulo">(GMT-03:00) Brasília / São Paulo</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Moeda</label>
                          <select defaultValue="BRL" className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold">
                            <option value="BRL">Real Brasileiro (BRL - R$)</option>
                          </select>
                        </div>
                      </div>
                      <div className="pt-2 flex justify-end">
                        <button onClick={() => showToast("Dados da conta salvos com sucesso!")} className="bg-[#0082c4] text-white font-bold px-6 py-2 rounded-lg text-xs hover:bg-sky-700 transition">
                          Salvar Alterações
                        </button>
                      </div>
                    </div>
                  )}

                  {settingsTab === 'usuarios' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <h2 className="text-sm font-bold text-[#002238]">Usuários Cadastrados com Acesso ao RD Marketing</h2>
                        <button
                          onClick={() => {
                            const name = prompt("Nome do novo usuário:");
                            const email = prompt("E-mail do novo usuário:");
                            if (name && email) {
                              setTeamUsers([...teamUsers, { id: `u-${Date.now()}`, name, email, role: 'Marketing', status: 'Ativo' }]);
                              showToast(`Convite de acesso enviado para ${email}!`);
                            }
                          }}
                          className="bg-[#0082c4] text-white font-bold px-4 py-1.5 rounded-lg text-xs hover:bg-sky-700 transition"
                        >
                          + Convidar Novo Usuário
                        </button>
                      </div>
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
                          <tr>
                            <th className="py-2.5 px-3">Nome</th>
                            <th className="py-2.5 px-3">E-mail</th>
                            <th className="py-2.5 px-3">Perfil de Acesso</th>
                            <th className="py-2.5 px-3">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {teamUsers.map((u) => (
                            <tr key={u.id} className="hover:bg-slate-50/70">
                              <td className="py-3 px-3 font-bold text-[#002238]">{u.name}</td>
                              <td className="py-3 px-3 text-slate-600">{u.email}</td>
                              <td className="py-3 px-3 font-semibold text-sky-800">{u.role}</td>
                              <td className="py-3 px-3"><span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200">{u.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {settingsTab === 'dominios' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-6 text-xs">
                      <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-bold text-[#002238]">Domínio de E-mail (Disparo de Campanhas)</div>
                            <div className="text-slate-500 mt-0.5">sincomercioguarulhos.com.br</div>
                          </div>
                          <span className="bg-emerald-50 text-emerald-700 font-bold px-3 py-1 rounded-full border border-emerald-200">✓ SPF & DKIM Verificados</span>
                        </div>
                      </div>

                      <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-bold text-[#002238]">Subdomínio de Landing Pages</div>
                            <div className="text-slate-500 mt-0.5">conteudo.sincomercioguarulhos.com.br (CNAME apontado)</div>
                          </div>
                          <span className="bg-emerald-50 text-emerald-700 font-bold px-3 py-1 rounded-full border border-emerald-200">✓ Certificado SSL Ativo</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {settingsTab === 'integracoes' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4 text-xs">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Código de Monitoramento Oficial (Tracking Script)</label>
                        <textarea
                          readOnly
                          rows="3"
                          value={`<script type="text/javascript" async src="https://d335luupugsy2.cloudfront.net/js/loader-scripts/48912389-9182-4112-bb28-291823918238-loader.js"></script>`}
                          className="w-full bg-slate-50 font-mono text-[11px] border border-slate-300 rounded-lg p-2.5 text-slate-700"
                        ></textarea>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="p-3 border border-slate-200 rounded-xl bg-slate-50">
                          <div className="font-bold text-[#002238]">Google Analytics 4 (GA4)</div>
                          <div className="text-slate-500 text-[11px] font-mono mt-1">ID: G-ZTT0L9XH9Y (Conectado ✓)</div>
                        </div>
                        <div className="p-3 border border-slate-200 rounded-xl bg-slate-50">
                          <div className="font-bold text-[#002238]">Meta Pixel & Instagram</div>
                          <div className="text-slate-500 text-[11px] font-mono mt-1">Conta: @sincomerciodeguarulhos (Conectado ✓)</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
"""

content = content[:main_pos] + new_screens + content[main_pos:]
print("Novas telas inseridas com sucesso.")

with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Arquivo standalone_crm.html atualizado completamente!")
