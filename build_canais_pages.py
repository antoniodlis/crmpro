# build_canais_pages.py
import re

with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add state variables for Canais module
old_email_state = r'''const [emailCampaigns, setEmailCampaigns] = useState([
        { id: 'em-1', name: 'Duplicado de Assembleia Geral 11/11', isSmart: true, status: 'enviados', date: '12/11/2026 11:00', selected: 30601, openRate: '11,72%', clickRate: '0,10%', bounceRate: '1,51%' },
        { id: 'em-2', name: 'Assembleia Geral 11/11', isSmart: true, status: 'enviados', date: '12/11/2026 08:30', selected: 10597, openRate: '35,45%', clickRate: '0,31%', bounceRate: '0,72%' },
        { id: 'em-3', name: 'ENCONTRO CONTABILIDADES 09/11/2026', isSmart: false, status: 'enviados', date: '10/11/2026 10:21', selected: 692, openRate: '13,25%', clickRate: '0,58%', bounceRate: '0,72%' },
        { id: 'em-4', name: 'Consulta às empresas sobre adaptação negociada das jornadas 09/11', isSmart: true, status: 'enviados', date: '10/11/2026 08:45', selected: 28450, openRate: '14,80%', clickRate: '0,22%', bounceRate: '1,10%' },
      ]);'''

new_email_state = r'''const [emailTab, setEmailTab] = useState('enviados'); // 'enviados', 'rascunhos', 'agendados', 'modelos'
      const [emailSearchQuery, setEmailSearchQuery] = useState('');
      const [emailPeriodFilter, setEmailPeriodFilter] = useState('all');
      const [emailSortOrder, setEmailSortOrder] = useState('desc');
      const [activeEmailMenuId, setActiveEmailMenuId] = useState(null);
      const [previewEmailItem, setPreviewEmailItem] = useState(null);
      const [previewTemplateItem, setPreviewTemplateItem] = useState(null);
      const [previewDevice, setPreviewDevice] = useState('desktop');
      const [templateSearchQuery, setTemplateSearchQuery] = useState('');

      const [emailCampaigns, setEmailCampaigns] = useState([
        { id: 'em-1', name: 'Duplicado de Assembleia Geral 11/11', isSmart: true, status: 'enviados', date: '12/11/2026 11:00', selected: 30601, statusIcon: 'red_alert', openRate: '11,77%', clickRate: '0,10%', bounceRate: '1,51%', spamRate: '0,00%', unsubRate: '0,02%' },
        { id: 'em-2', name: 'Assembleia Geral 11/11', isSmart: true, status: 'enviados', date: '12/11/2026 08:30', selected: 10597, statusIcon: 'orange_minus', openRate: '35,52%', clickRate: '0,31%', bounceRate: '0,72%', spamRate: '0,00%', unsubRate: '0,01%' },
        { id: 'em-3', name: 'ENCONTRO CONTABILIDADES 09/11/2026', isSmart: false, status: 'enviados', date: '10/11/2026 10:21', selected: 692, statusIcon: 'red_alert', openRate: '13,25%', clickRate: '0,58%', bounceRate: '0,72%', spamRate: '0,00%', unsubRate: '0,00%' },
        { id: 'em-4', name: 'Consulta às empresas sobre adaptação negociada das jornadas 09/11', isSmart: true, status: 'enviados', date: '10/11/2026 08:45', selected: 10690, statusIcon: 'orange_minus', openRate: '34,28%', clickRate: '0,31%', bounceRate: '0,66%', spamRate: '0,00%', unsubRate: '0,10%' },
        { id: 'em-5', name: 'COMUNICADO URGENTE: Benefícios Corporativos 2026', isSmart: false, status: 'enviados', date: '05/11/2026 14:15', selected: 14250, statusIcon: 'orange_minus', openRate: '28,90%', clickRate: '1,12%', bounceRate: '0,85%', spamRate: '0,01%', unsubRate: '0,04%' },
        { id: 'em-6', name: 'NR-1 Segurança do Trabalho: Nova Portaria MTE', isSmart: true, status: 'enviados', date: '28/10/2026 09:30', selected: 8940, statusIcon: 'orange_minus', openRate: '31,45%', clickRate: '2,05%', bounceRate: '0,42%', spamRate: '0,00%', unsubRate: '0,02%' },
      ]);

      const [draftEmails, setDraftEmails] = useState([
        { id: 'dr-1', name: 'Venda mais Comercio 17/11', lastEdited: '17/11/2026 10:36' },
        { id: 'dr-2', name: 'TESTE FERIADO 04-11', lastEdited: '04/11/2026 12:34' },
        { id: 'dr-3', name: 'Dr comercio', lastEdited: '07/10/2026 14:23' },
        { id: 'dr-4', name: 'NR-1 24/09/2026', lastEdited: '24/09/2026 15:07' },
        { id: 'dr-5', name: 'Assembleia 14/08', lastEdited: '14/08/2026 11:08' },
        { id: 'dr-6', name: 'Contribuição 05/08', lastEdited: '05/08/2026 14:52' },
      ]);

      const [scheduledEmails, setScheduledEmails] = useState([
        { id: 'sc-1', name: 'Comunicado Feriado Consciência Negra', scheduledDate: '20/11/2026 09:00', recipients: 31200 },
        { id: 'sc-2', name: 'Lembrete 2º Encontro de Contadores', scheduledDate: '16/11/2026 14:00', recipients: 692 },
        { id: 'sc-3', name: 'Campanha NR-1 Segunda Turma', scheduledDate: '25/11/2026 10:00', recipients: 8500 },
      ]);

      const [beeTemplates, setBeeTemplates] = useState([
        { id: 'tpl-1', title: '1 coluna (single_column)', category: 'Conteúdo & Conversão', color: '#EC4899', badge: 'EBOOK', desc: 'Layout focado na entrega de materiais educativos, eBooks e guias práticos com botão de download de alta conversão.' },
        { id: 'tpl-2', title: 'Minimalista (simple_cta)', category: 'Confirmação & Onboarding', color: '#10B981', badge: 'CTA RÁPIDO', desc: 'Design limpo e direto com foco exclusivo em uma ação principal, ideal para validações e confirmações rápidas.' },
        { id: 'tpl-3', title: 'Mensagem Simples', category: 'Comunicação Pessoal', color: '#6366F1', badge: 'HUMANIZADO', desc: 'Formato carta pessoal personalizada com variáveis dinâmicas (*|PRIMEIRO_NOME|*, *|EMPRESA|*) e assinatura do remetente.' },
        { id: 'tpl-4', title: 'Newsletter', category: 'Informativo', color: '#8B5CF6', badge: 'EDITORIAL', desc: 'Estrutura em blocos editoriais para compilação semanal de notícias do comércio, artigos e convites para eventos.' },
        { id: 'tpl-5', title: 'Confirmação de Pedido', category: 'Transacional', color: '#3B82F6', badge: 'TRANSAÇÃO', desc: 'Estrutura para envio de comprovantes de filiação, recibos sindicais e detalhamento de solicitações corporativas.' },
        { id: 'tpl-6', title: 'Moda / Coleção de Outono', category: 'Visual & Produtos', color: '#F59E0B', badge: 'CATÁLOGO', desc: 'Visual estilo revista com fotografias destacadas, cartões de produtos e botões promocionais.' },
        { id: 'tpl-7', title: 'Receba nossas boas-vindas!', category: 'Boas-Vindas', color: '#EAB308', badge: 'ONBOARDING', desc: 'Design acolhedor com paleta amigável e blocos explicativos para apresentar benefícios a novos associados.' },
        { id: 'tpl-8', title: 'Varejo / Oferta Especial', category: 'Comercial & Vendas', color: '#EF4444', badge: 'PROMOÇÃO', desc: 'Layout comercial com badges de oportunidade, condições exclusivas e contadores promocionais.' },
      ]);'''

if old_email_state in content:
    content = content.replace(old_email_state, new_email_state)
    print("✓ Estados de Email atualizados!")
else:
    print("⚠️ old_email_state não encontrado!")

# 2. Update getRouteFromUrl and navigateTo
old_route_code = r'''          if (path.startsWith('/email')) return 'emails';'''
new_route_code = r'''          // Mapeamento Completo das Rotas de E-mail e Modelos BEE
          if (path.includes('/bee_templates') || path.includes('bee-templates') || path.includes('/email/modelos')) return 'bee-templates';
          if (path.includes('/emails/sent') || path.includes('emails-sent')) return 'emails-sent';
          if (path.startsWith('/emails') || path.startsWith('/email')) return 'emails-sent';'''

if old_route_code in content:
    content = content.replace(old_route_code, new_route_code)
    print("✓ getRouteFromUrl atualizado com rotas de email!")
else:
    print("⚠️ old_route_code não encontrado")

old_nav_code = r'''        else if (route === 'emails') path = '/email';'''
new_nav_code = r'''        else if (route === 'emails' || route === 'emails-sent') path = '/emails/sent';
        else if (route === 'bee-templates') path = '/bee_templates';'''

if old_nav_code in content:
    content = content.replace(old_nav_code, new_nav_code)
    print("✓ navigateTo atualizado com /emails/sent e /bee_templates!")
else:
    print("⚠️ old_nav_code não encontrado")

# 3. Update Canais Flyout menu
old_canais_flyout = r'''                    <div className="py-0.5 space-y-0.5">
                      <button onClick={() => navigateTo('emails')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Email</span>
                        <span className="text-[10px] bg-purple-900/60 text-purple-300 font-bold px-1.5 py-0.5 rounded">698</span>
                      </button>
                      <button onClick={() => navigateTo('whatsapp')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Mensagens de WhatsApp</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-extrabold px-1.5 py-0.5 rounded-full uppercase">NOVO</span>
                      </button>
                    </div>'''

new_canais_flyout = r'''                    <div className="py-1 space-y-0.5">
                      <button onClick={() => navigateTo('emails-sent')} className="w-full px-4 py-2 text-left text-[13px] font-bold text-[#00C0DB] hover:bg-white/10 flex items-center justify-between transition cursor-pointer">
                        <span>E-mail Marketing</span>
                        <span className="text-[10px] bg-purple-900/80 text-purple-200 font-bold px-1.5 py-0.5 rounded">698</span>
                      </button>
                      <button onClick={() => navigateTo('bee-templates')} className="w-full px-4 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Modelos de E-mail</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-black px-1.5 py-0.5 rounded-full uppercase">BEE</span>
                      </button>
                      <button onClick={() => navigateTo('whatsapp')} className="w-full px-4 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Mensagem de WhatsApp</span>
                        <span className="text-[10px] bg-emerald-900/60 text-emerald-300 font-bold px-1.5 py-0.5 rounded-full uppercase">OFICIAL</span>
                      </button>
                      <button onClick={() => showToast('Disparos de Mensagens de SMS ativos!')} className="w-full px-4 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Mensagem de SMS</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-extrabold px-1.5 py-0.5 rounded-full uppercase">NOVO</span>
                      </button>
                      <button onClick={() => showToast('Notificações Web Push prontas para ativação!')} className="w-full px-4 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Web Push</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-extrabold px-1.5 py-0.5 rounded-full uppercase">NOVO</span>
                      </button>
                    </div>'''

if old_canais_flyout in content:
    content = content.replace(old_canais_flyout, new_canais_flyout)
    print("✓ Flyout Canais atualizado 1:1 com screenshot!")
else:
    print("⚠️ old_canais_flyout não encontrado")

# 4. Update Sidebar Canais icon active condition
old_sidebar_canais = r'''currentRoute === 'emails' || currentRoute === 'whatsapp' || activeFlyoutMenu === 'canais' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}'''
new_sidebar_canais = r'''currentRoute === 'emails' || currentRoute === 'emails-sent' || currentRoute === 'bee-templates' || currentRoute === 'whatsapp' || activeFlyoutMenu === 'canais' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}'''

if old_sidebar_canais in content:
    content = content.replace(old_sidebar_canais, new_sidebar_canais)
    print("✓ Sidebar Canais ativação de rota atualizada!")

# 5. Build full EmailsSentPage and BeeTemplatesPage
old_emails_block = r'''              {/* ======================================================== */}
              {/* TELA: EMAIL MARKETING */}
              {/* ======================================================== */}
              {currentRoute === 'emails' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Canais</div>
                      <h1 className="text-2xl font-extrabold text-rd-dark">Email Marketing</h1>
                    </div>
                    <button onClick={() => setModalOpen('new-email')} className="bg-rd-tealDark text-white font-bold px-5 py-2 rounded-lg text-sm hover:bg-slate-900 transition shadow">
                      + Criar E-mail
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 font-bold text-rd-grayText uppercase">
                        <tr>
                          <th className="py-3 px-4">Nome do E-mail</th>
                          <th className="py-3 px-4">Data de Envio</th>
                          <th className="py-3 px-4">Selecionados</th>
                          <th className="py-3 px-4">Abertura</th>
                          <th className="py-3 px-4">Cliques</th>
                          <th className="py-3 px-4 text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {emailCampaigns.map((em) => (
                          <tr key={em.id} className="hover:bg-slate-50/80 transition">
                            <td className="py-3.5 px-4 font-bold text-sky-800">{em.name}</td>
                            <td className="py-3.5 px-4 text-slate-500">{em.date}</td>
                            <td className="py-3.5 px-4 font-bold text-slate-700">{em.selected.toLocaleString('pt-BR')}</td>
                            <td className="py-3.5 px-4 font-bold text-emerald-700">{em.openRate}</td>
                            <td className="py-3.5 px-4 font-semibold text-slate-700">{em.clickRate}</td>
                            <td className="py-3.5 px-4 text-right">
                              <button onClick={() => showToast(`Relatório detalhado de ${em.name}`)} className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded font-bold text-slate-700">
                                Relatório
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}'''

new_emails_block = r'''              {/* ======================================================== */}
              {/* TELA OFICIAL 1: CAMPANHAS DE E-MAIL / ENVIADOS (/emails/sent 1:1) */}
              {/* ======================================================== */}
              {(currentRoute === 'emails-sent' || currentRoute === 'emails') && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  {/* Cabeçalho Oficial: Título, Ícone de Configurações, Comparar Canais e Criar E-mail */}
                  <div className="flex items-center justify-between pb-1">
                    <div className="flex items-center space-x-3">
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">E-mail</h1>
                      <button
                        onClick={() => navigateTo('settings')}
                        className="text-slate-400 hover:text-[#008299] p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                        title="Configurações de Envio e Domínios"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      </button>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => {
                          navigateTo('analytics');
                          showToast('Relatório de Comparação de Canais carregado!');
                        }}
                        className="bg-[#D7F4FA] hover:bg-[#c3eef7] text-[#008299] font-bold px-4 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-2xs cursor-pointer"
                      >
                        <span className="text-sm font-bold">📊</span>
                        <span>Comparar canais</span>
                      </button>

                      <button
                        onClick={() => navigateTo('bee-templates')}
                        className="bg-[#0C3243] hover:bg-slate-900 text-white font-bold px-5 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-sm cursor-pointer"
                        title="Criar novo e-mail a partir de modelos"
                      >
                        <span className="text-sm font-bold">✉</span>
                        <span>Criar E-mail</span>
                      </button>
                    </div>
                  </div>

                  {/* Barra de Filtros, Período, Busca e Ordenação */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center space-x-3 flex-1 max-w-2xl">
                      {/* Campo de Busca */}
                      <div className="relative w-72">
                        <input
                          type="text"
                          placeholder="Buscar e-mail"
                          value={emailSearchQuery}
                          onChange={(e) => setEmailSearchQuery(e.target.value)}
                          className="w-full bg-white border border-slate-300 rounded-lg pl-3 pr-8 py-2 text-xs font-medium focus:outline-none focus:border-[#00A4B8] shadow-2xs"
                        />
                        <span className="absolute right-2.5 top-2.5 text-slate-400 text-xs pointer-events-none">🔍</span>
                      </div>

                      {/* Dropdown de Período */}
                      <select
                        value={emailPeriodFilter}
                        onChange={(e) => setEmailPeriodFilter(e.target.value)}
                        className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#00A4B8] shadow-2xs cursor-pointer"
                      >
                        <option value="all">📅 Todo o período</option>
                        <option value="30days">📅 Últimos 30 dias</option>
                        <option value="60days">📅 Últimos 60 dias</option>
                        <option value="year">📅 Este ano (2026)</option>
                      </select>

                      {/* Dropdown de Filtros Avançados */}
                      <button
                        onClick={() => showToast('Filtros avançados: Tipo de Envio, Remetente e Segmentações')}
                        className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-3 py-2 rounded-lg text-xs flex items-center space-x-1.5 shadow-2xs cursor-pointer"
                      >
                        <span>▼</span>
                        <span>Filtros</span>
                        <span className="text-[10px] text-slate-400">▾</span>
                      </button>

                      {/* Dropdown de Ordenação */}
                      <select
                        value={emailSortOrder}
                        onChange={(e) => setEmailSortOrder(e.target.value)}
                        className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#00A4B8] shadow-2xs cursor-pointer"
                      >
                        <option value="desc">⇅ Data de envio (Mais recentes)</option>
                        <option value="asc">⇅ Data de envio (Mais antigos)</option>
                        <option value="open">⇅ Maior taxa de abertura</option>
                        <option value="click">⇅ Maior taxa de clique</option>
                      </select>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          showToast('Exportando relatório consolidado de campanhas em CSV...');
                          window.location.href = '/api/leads/export/csv';
                        }}
                        className="p-2 border border-slate-300 hover:bg-slate-50 text-slate-600 rounded-lg transition shadow-2xs cursor-pointer"
                        title="Exportar dados da tabela"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                      </button>
                    </div>
                  </div>

                  {/* 4 Abas Oficiais do RD Station 1:1 */}
                  <div className="border-b border-slate-200 flex items-center space-x-8 text-xs font-bold text-slate-500">
                    <button
                      onClick={() => setEmailTab('enviados')}
                      className={`pb-3 transition flex items-center space-x-1.5 cursor-pointer ${
                        emailTab === 'enviados'
                          ? 'border-b-2 border-[#00A4B8] text-[#008299] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>Enviados ({emailCampaigns.length})</span>
                    </button>

                    <button
                      onClick={() => setEmailTab('rascunhos')}
                      className={`pb-3 transition flex items-center space-x-1.5 cursor-pointer ${
                        emailTab === 'rascunhos'
                          ? 'border-b-2 border-[#00A4B8] text-[#008299] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>Rascunhos ({draftEmails.length})</span>
                    </button>

                    <button
                      onClick={() => setEmailTab('agendados')}
                      className={`pb-3 transition flex items-center space-x-1.5 cursor-pointer ${
                        emailTab === 'agendados'
                          ? 'border-b-2 border-[#00A4B8] text-[#008299] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>Agendados ({scheduledEmails.length})</span>
                    </button>

                    <button
                      onClick={() => setEmailTab('modelos')}
                      className={`pb-3 transition flex items-center space-x-1.5 cursor-pointer ${
                        emailTab === 'modelos'
                          ? 'border-b-2 border-[#00A4B8] text-[#008299] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>Modelos/Fluxos ({beeTemplates.length})</span>
                    </button>
                  </div>

                  {/* ======================================================== */}
                  {/* CONTEÚDO DA ABA 1: ENVIADOS (TABELA COMPLETA COM 9 COLUNAS) */}
                  {/* ======================================================== */}
                  {emailTab === 'enviados' && (
                    <div className="space-y-4">
                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-4 px-6">NOME DO E-MAIL</th>
                              <th className="py-4 px-4 whitespace-nowrap">
                                <div className="flex items-center space-x-1">
                                  <span>DATA DE ENVIO</span>
                                  <span>▾</span>
                                </div>
                              </th>
                              <th className="py-4 px-4 text-center">SELECIONADOS</th>
                              <th className="py-4 px-4 text-center">ABERTURA</th>
                              <th className="py-4 px-4 text-center">CLIQUES</th>
                              <th className="py-4 px-4 text-center">BOUNCES</th>
                              <th className="py-4 px-4 text-center">SPAM</th>
                              <th className="py-4 px-4 text-center">DESCADASTROS</th>
                              <th className="py-4 px-6 text-right">AÇÕES</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {emailCampaigns
                              .filter(em => !emailSearchQuery || em.name.toLowerCase().includes(emailSearchQuery.toLowerCase()))
                              .map((em) => (
                                <tr key={em.id} className="hover:bg-slate-50/80 transition group">
                                  {/* Nome do E-mail e Badge de Envio Inteligente */}
                                  <td className="py-4 px-6 max-w-xs">
                                    <div className="space-y-1.5">
                                      <button
                                        onClick={() => setPreviewEmailItem(em)}
                                        className="font-bold text-[13px] text-[#0077b6] hover:underline text-left cursor-pointer leading-snug"
                                        title="Clique para visualizar o e-mail e métricas"
                                      >
                                        {em.name}
                                      </button>
                                      {em.isSmart && (
                                        <div>
                                          <span className="inline-block bg-[#6938EF] text-white font-extrabold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider shadow-2xs">
                                            ENVIO INTELIGENTE
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                  </td>

                                  {/* Data de Envio */}
                                  <td className="py-4 px-4 whitespace-nowrap font-medium text-slate-600 text-xs">
                                    {em.date}
                                  </td>

                                  {/* Selecionados */}
                                  <td className="py-4 px-4 text-center">
                                    <div className="inline-flex items-center space-x-1.5 font-bold text-slate-800 text-xs">
                                      <span>{typeof em.selected === 'number' ? em.selected.toLocaleString('pt-BR') : em.selected}</span>
                                      {em.statusIcon === 'red_alert' && (
                                        <span className="w-4 h-4 rounded-full bg-rose-100 text-rose-600 font-black text-[10px] flex items-center justify-center" title="Base volumosa auditada">
                                          !
                                        </span>
                                      )}
                                      {em.statusIcon === 'orange_minus' && (
                                        <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-600 font-black text-[10px] flex items-center justify-center" title="Segmentação otimizada">
                                          -
                                        </span>
                                      )}
                                    </div>
                                  </td>

                                  {/* Abertura */}
                                  <td className="py-4 px-4 text-center font-bold text-slate-800 text-xs">
                                    {em.openRate}
                                  </td>

                                  {/* Cliques */}
                                  <td className="py-4 px-4 text-center font-bold text-slate-800 text-xs">
                                    {em.clickRate}
                                  </td>

                                  {/* Bounces */}
                                  <td className="py-4 px-4 text-center font-semibold text-slate-600 text-xs">
                                    {em.bounceRate}
                                  </td>

                                  {/* Spam */}
                                  <td className="py-4 px-4 text-center font-semibold text-slate-600 text-xs">
                                    {em.spamRate || '0,00%'}
                                  </td>

                                  {/* Descadastros */}
                                  <td className="py-4 px-4 text-center font-semibold text-slate-600 text-xs">
                                    {em.unsubRate || '0,01%'}
                                  </td>

                                  {/* Ações (Dropdown de 3 pontinhos) */}
                                  <td className="py-4 px-6 text-right relative">
                                    <button
                                      onClick={() => setActiveEmailMenuId(activeEmailMenuId === em.id ? null : em.id)}
                                      className="w-7 h-7 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-800 font-bold transition flex items-center justify-center cursor-pointer ml-auto"
                                      title="Mais opções"
                                    >
                                      ⋮
                                    </button>

                                    {activeEmailMenuId === em.id && (
                                      <div className="absolute right-6 top-11 w-44 bg-white border border-slate-200 rounded-xl shadow-xl z-30 py-1 font-semibold text-left text-xs animate-fadeIn">
                                        <button
                                          onClick={() => {
                                            setActiveEmailMenuId(null);
                                            setPreviewEmailItem(em);
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2"
                                        >
                                          <span>👁 Visualizar e-mail</span>
                                        </button>
                                        <button
                                          onClick={() => {
                                            setActiveEmailMenuId(null);
                                            setPreviewEmailItem(em);
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2"
                                        >
                                          <span>📊 Estatísticas</span>
                                        </button>
                                        <button
                                          onClick={() => {
                                            setActiveEmailMenuId(null);
                                            const duplicated = {
                                              ...em,
                                              id: `em-copy-${Date.now()}`,
                                              name: `Duplicado de ${em.name}`,
                                              date: 'Hoje às 14:00',
                                              selected: 0,
                                              openRate: '0,00%',
                                              clickRate: '0,00%',
                                              bounceRate: '0,00%'
                                            };
                                            setEmailCampaigns([duplicated, ...emailCampaigns]);
                                            showToast(`Campanha "${em.name}" duplicada com sucesso!`);
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2"
                                        >
                                          <span>📋 Duplicar</span>
                                        </button>
                                        <button
                                          onClick={() => {
                                            setActiveEmailMenuId(null);
                                            const newTpl = {
                                              id: `tpl-${Date.now()}`,
                                              title: `Modelo: ${em.name}`,
                                              category: 'Modelos Exportados',
                                              color: '#008299',
                                              badge: 'PERSONALIZADO',
                                              desc: `Modelo criado a partir da campanha "${em.name}".`
                                            };
                                            setBeeTemplates([newTpl, ...beeTemplates]);
                                            showToast('Modelo exportado para a biblioteca BEE com sucesso!');
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2 border-t border-slate-100"
                                        >
                                          <span>💾 Exportar modelo</span>
                                        </button>
                                      </div>
                                    )}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Paginação Oficial do RD Station 1:1 */}
                      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 px-1">
                        <div>
                          Mostrando <strong>1 a {emailCampaigns.length}</strong> de <strong>698 e-mails</strong>
                        </div>
                        <div className="flex items-center space-x-1">
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-slate-400 font-semibold cursor-not-allowed" disabled>
                            Anterior
                          </button>
                          <button className="px-3 py-1.5 bg-[#00A4B8] text-white font-bold rounded-lg shadow-2xs">
                            1
                          </button>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-semibold">
                            2
                          </button>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-semibold">
                            3
                          </button>
                          <span className="px-2 text-slate-400">...</span>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-semibold">
                            70
                          </button>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-semibold">
                            Próxima
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* CONTEÚDO DA ABA 2: RASCUNHOS (1:1 COM IMAGEM 4) */}
                  {/* ======================================================== */}
                  {emailTab === 'rascunhos' && (
                    <div className="space-y-4">
                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-4 px-6">NOME DO E-MAIL</th>
                              <th className="py-4 px-6 whitespace-nowrap">
                                <div className="flex items-center space-x-1">
                                  <span>ÚLTIMA EDIÇÃO</span>
                                  <span>▾</span>
                                </div>
                              </th>
                              <th className="py-4 px-6 text-right">AÇÕES</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {draftEmails.map((dr) => (
                              <tr key={dr.id} className="hover:bg-slate-50/80 transition">
                                <td className="py-4 px-6">
                                  <button
                                    onClick={() => navigateTo('bee-templates')}
                                    className="font-bold text-[13px] text-[#0077b6] hover:underline text-left cursor-pointer"
                                  >
                                    {dr.name}
                                  </button>
                                </td>
                                <td className="py-4 px-6 font-medium text-slate-600">
                                  {dr.lastEdited}
                                </td>
                                <td className="py-4 px-6 text-right">
                                  <div className="flex items-center justify-end space-x-2">
                                    <button
                                      onClick={() => navigateTo('bee-templates')}
                                      className="px-3 py-1 bg-white hover:bg-sky-50 border border-slate-200 text-[#008299] font-bold rounded-md text-xs shadow-2xs"
                                    >
                                      Editar
                                    </button>
                                    <button
                                      onClick={() => {
                                        if (confirm(`Deseja excluir o rascunho "${dr.name}"?`)) {
                                          setDraftEmails(draftEmails.filter(d => d.id !== dr.id));
                                          showToast(`Rascunho "${dr.name}" excluído.`);
                                        }
                                      }}
                                      className="p-1 hover:bg-rose-50 text-rose-500 rounded font-bold text-sm"
                                      title="Excluir rascunho"
                                    >
                                      🗑
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* CONTEÚDO DA ABA 3: AGENDADOS */}
                  {/* ======================================================== */}
                  {emailTab === 'agendados' && (
                    <div className="space-y-4">
                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-4 px-6">NOME DO E-MAIL</th>
                              <th className="py-4 px-6">DATA PREVISTA DE ENVIO</th>
                              <th className="py-4 px-6 text-center">DESTINATÁRIOS ESTIMADOS</th>
                              <th className="py-4 px-6 text-right">AÇÕES</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {scheduledEmails.map((sc) => (
                              <tr key={sc.id} className="hover:bg-slate-50/80 transition">
                                <td className="py-4 px-6 font-bold text-slate-800 text-[13px]">
                                  {sc.name}
                                </td>
                                <td className="py-4 px-6 font-semibold text-emerald-700 flex items-center space-x-1.5">
                                  <span>⏰</span>
                                  <span>{sc.scheduledDate}</span>
                                </td>
                                <td className="py-4 px-6 text-center font-bold text-slate-700">
                                  {sc.recipients.toLocaleString('pt-BR')} leads
                                </td>
                                <td className="py-4 px-6 text-right">
                                  <button
                                    onClick={() => {
                                      setScheduledEmails(scheduledEmails.filter(s => s.id !== sc.id));
                                      showToast(`Envio agendado de "${sc.name}" cancelado.`);
                                    }}
                                    className="px-3 py-1 bg-white hover:bg-rose-50 border border-rose-200 text-rose-600 font-bold rounded-md text-xs"
                                  >
                                    Cancelar Envio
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
                  {/* CONTEÚDO DA ABA 4: MODELOS / FLUXOS */}
                  {/* ======================================================== */}
                  {emailTab === 'modelos' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4 shadow-2xs">
                      <div className="w-12 h-12 rounded-full bg-[#D7F4FA] text-[#008299] flex items-center justify-center font-bold text-xl mx-auto">
                        📑
                      </div>
                      <h3 className="font-extrabold text-base text-[#1F2D30]">Biblioteca de Modelos BEE & Fluxos</h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Você possui <strong>{beeTemplates.length} modelos prontos</strong> catalogados para campanhas de e-mail marketing e fluxos automatizados.
                      </p>
                      <button
                        onClick={() => navigateTo('bee-templates')}
                        className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-6 py-2.5 rounded-lg text-xs shadow-sm transition inline-flex items-center space-x-2"
                      >
                        <span>Abrir Catálogo de Modelos Prontos →</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA OFICIAL 2: CATÁLOGO DE MODELOS BEE (/bee_templates 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'bee-templates' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  {/* Topo de Navegação: Seta voltar, Subtítulo, Título e Ações */}
                  <div className="flex items-center justify-between pb-2">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => navigateTo('emails-sent')}
                          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700 font-bold transition cursor-pointer text-lg"
                          title="Voltar para E-mail Marketing"
                        >
                          ←
                        </button>
                        <div>
                          <div className="text-xs text-slate-500 font-medium">
                            Aproveite as inspirações. É só editar o conteúdo do seu jeito.
                          </div>
                          <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Modelos prontos</h1>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => {
                          const htmlCode = prompt('Cole seu código HTML completo de email:');
                          if (htmlCode) {
                            showToast('Modelo importado via HTML com sucesso!');
                            navigateTo('emails-sent');
                          }
                        }}
                        className="bg-[#D7F4FA] hover:bg-[#c3eef7] text-[#008299] font-bold px-4 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-2xs cursor-pointer"
                      >
                        <span className="font-mono font-bold text-sm">&lt;/&gt;</span>
                        <span>Importar com HTML</span>
                      </button>

                      <button
                        onClick={() => {
                          const name = prompt('Nome da nova campanha de e-mail em branco:', 'Campanha em Branco');
                          if (name) {
                            const newDraft = { id: `dr-${Date.now()}`, name, lastEdited: 'Agora' };
                            setDraftEmails([newDraft, ...draftEmails]);
                            showToast(`E-mail "${name}" criado em branco com sucesso!`);
                            navigateTo('emails-sent');
                          }
                        }}
                        className="bg-[#0C3243] hover:bg-slate-900 text-white font-bold px-5 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-sm cursor-pointer"
                      >
                        <span className="text-sm font-bold">✉</span>
                        <span>Criar E-mail em branco</span>
                      </button>
                    </div>
                  </div>

                  {/* Barra de Busca de Templates */}
                  <div className="pt-1 pb-2">
                    <div className="relative max-w-sm">
                      <input
                        type="text"
                        placeholder="Buscar Template"
                        value={templateSearchQuery}
                        onChange={(e) => setTemplateSearchQuery(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-full pl-4 pr-10 py-2.5 text-xs font-medium focus:outline-none focus:border-[#00A4B8] shadow-2xs"
                      />
                      <span className="absolute right-3.5 top-3 text-slate-400 text-xs pointer-events-none">🔍</span>
                    </div>
                  </div>

                  {/* Grid de Cards dos 8 Modelos Oficiais BEE (4 Colunas 1:1 com a Imagem 2) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
                    {beeTemplates
                      .filter(tpl => !templateSearchQuery || tpl.title.toLowerCase().includes(templateSearchQuery.toLowerCase()))
                      .map((tpl) => (
                        <div
                          key={tpl.id}
                          className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-[#00A4B8] transition duration-200 flex flex-col justify-between group"
                        >
                          {/* Miniatura Gráfica Fiel do Template */}
                          <div className="p-4 bg-slate-50 border-b border-slate-100 flex flex-col items-center justify-center relative overflow-hidden h-72">
                            {/* Overlay de Ação no Hover */}
                            <div className="absolute inset-0 bg-[#0C3243]/80 backdrop-blur-2xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-6 space-y-3 z-10">
                              <span className="text-white text-xs font-semibold text-center leading-snug">
                                {tpl.desc}
                              </span>
                              <div className="flex items-center space-x-2 w-full pt-2">
                                <button
                                  onClick={() => setPreviewTemplateItem(tpl)}
                                  className="flex-1 bg-white hover:bg-slate-100 text-[#0C3243] font-bold py-2 rounded-lg text-xs text-center transition cursor-pointer shadow-xs"
                                >
                                  Pré-visualizar
                                </button>
                                <button
                                  onClick={() => {
                                    const emailName = prompt(`Nome para sua nova campanha usando o modelo "${tpl.title}":`, `${tpl.title} - Campanha Oficial`);
                                    if (emailName) {
                                      const newDr = {
                                        id: `dr-${Date.now()}`,
                                        name: emailName,
                                        lastEdited: 'Agora'
                                      };
                                      setDraftEmails([newDr, ...draftEmails]);
                                      showToast(`Campanha "${emailName}" criada com sucesso a partir do modelo!`);
                                      navigateTo('emails-sent');
                                    }
                                  }}
                                  className="flex-1 bg-[#00A4B8] hover:bg-[#008a9c] text-white font-bold py-2 rounded-lg text-xs text-center transition cursor-pointer shadow-xs"
                                >
                                  Selecionar
                                </button>
                              </div>
                            </div>

                            {/* Renderização Visual do Envelope / Folha A4 do Modelo */}
                            <div className="w-full max-w-[210px] bg-white rounded-lg shadow-sm border border-slate-200 p-3 text-[9px] text-slate-700 flex flex-col justify-between h-full pointer-events-none select-none">
                              {/* Topo do Template: Logo */}
                              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                <div className="font-extrabold text-[10px] tracking-wider text-slate-800">
                                  logoipsum
                                </div>
                                <span className="text-[8px] text-slate-400">Ver no navegador</span>
                              </div>

                              {/* Meio: Conteúdo estilizado por tipo */}
                              <div className="py-2 space-y-1.5 my-auto text-center">
                                <div className="font-black text-[11px] leading-tight text-slate-800">
                                  {tpl.id === 'tpl-1' && 'Para quem tem livro novo na área... eBook | Título do seu material'}
                                  {tpl.id === 'tpl-2' && 'Estamos quase lá... Confirme seu e-mail'}
                                  {tpl.id === 'tpl-3' && 'Olá, *|PRIMEIRO_NOME|*! Um prazer te ver por aqui.'}
                                  {tpl.id === 'tpl-4' && 'Fique por dentro das novidades da semana!'}
                                  {tpl.id === 'tpl-5' && 'Que honra ter você conosco! Seu pedido foi confirmado.'}
                                  {tpl.id === 'tpl-6' && 'Novidades exclusivas! Confira a nova coleção de outono.'}
                                  {tpl.id === 'tpl-7' && 'Que felicidade ter você aqui! Seja muito bem-vindo.'}
                                  {tpl.id === 'tpl-8' && 'Ofertas Especiais e Exclusivas para Associados!'}
                                </div>

                                <div className="text-[8px] text-slate-400 line-clamp-2">
                                  Personalize facilmente títulos, imagens, links e botões diretamente no editor BEE.
                                </div>

                                {/* Botão de Ação Colorido */}
                                <div className="pt-1">
                                  <div
                                    style={{ backgroundColor: tpl.color }}
                                    className="text-white font-black text-[9px] py-1.5 px-3 rounded-md uppercase tracking-wider mx-auto w-fit shadow-2xs"
                                  >
                                    {tpl.id === 'tpl-2' ? 'Confirmar e-mail' : 'Clique para ver mais'}
                                  </div>
                                </div>
                              </div>

                              {/* Rodapé do Template */}
                              <div className="pt-2 border-t border-slate-100 text-[8px] text-slate-400 text-center">
                                Sincomércio Guarulhos · FecomercioSP
                              </div>
                            </div>
                          </div>

                          {/* Título do Card abaixo da miniatura (1:1 com a Imagem 2) */}
                          <div className="p-4 text-center">
                            <h4 className="font-bold text-xs text-slate-800 group-hover:text-[#008299] transition">
                              {tpl.title}
                            </h4>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}'''

if old_emails_block in content:
    content = content.replace(old_emails_block, new_emails_block)
    print("✓ Blocos EmailsSentPage e BeeTemplatesPage injetados!")
else:
    print("⚠️ old_emails_block não encontrado!")

# 6. Add Modal for Email Preview and Template Preview
old_preview_modal = r'''          {/* MODAL: PRÉ-VISUALIZAÇÃO COMPLETA DE LANDING PAGE */}'''

new_modals = r'''          {/* MODAL: VISUALIZAR E-MAIL ENVIADO COM ESTATÍSTICAS */}
          {previewEmailItem && (
            <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setPreviewEmailItem(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-slate-200 flex flex-col" onClick={(e) => e.stopPropagation()}>
                <div className="p-4 bg-[#0C3243] text-white flex items-center justify-between shrink-0">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs text-[#00C0DB]">✉ E-mail Marketing:</span>
                    <span className="font-bold text-xs truncate max-w-md">{previewEmailItem.name}</span>
                  </div>
                  <button onClick={() => setPreviewEmailItem(null)} className="text-white hover:text-slate-300 font-bold px-2 py-1 text-sm">✕</button>
                </div>

                <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400">Enviado em:</span> <strong>{previewEmailItem.date}</strong>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div>
                      <span className="text-slate-400">Leads:</span> <strong className="text-slate-800">{typeof previewEmailItem.selected === 'number' ? previewEmailItem.selected.toLocaleString('pt-BR') : previewEmailItem.selected}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Abertura:</span> <strong className="text-emerald-600">{previewEmailItem.openRate}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Cliques:</span> <strong className="text-sky-600">{previewEmailItem.clickRate}</strong>
                    </div>
                  </div>
                </div>

                <div className="p-8 overflow-y-auto max-h-[500px] flex justify-center bg-[#E5E9EC]">
                  <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 space-y-4 text-xs text-slate-800">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                      <strong className="text-base text-[#0C3243]">Sincomércio Guarulhos</strong>
                      <span className="text-[10px] text-slate-400">FecomercioSP</span>
                    </div>

                    <h2 className="text-lg font-black text-slate-900 leading-snug">
                      {previewEmailItem.name}
                    </h2>

                    <p className="text-slate-600 leading-relaxed">
                      Prezado associado e parceiro comercial,<br /><br />
                      Informamos que as diretrizes estratégicas e convocações oficiais para o setor varejista já estão disponíveis para consulta online em nosso portal corporativo.
                    </p>

                    <div className="p-4 bg-sky-50 rounded-xl border border-sky-100 text-center space-y-2">
                      <div className="font-bold text-[#008299]">Acesse agora a circular completa</div>
                      <button className="bg-[#0080a7] text-white font-extrabold px-6 py-2 rounded-lg text-xs shadow-sm">
                        Confirmar Participação
                      </button>
                    </div>

                    <div className="text-[10px] text-slate-400 pt-4 border-t border-slate-100 text-center">
                      Você recebeu este e-mail por fazer parte do quadro sindical do Sincomércio Guarulhos.<br />
                      Para alterar suas preferências, <span className="underline cursor-pointer">clique aqui</span>.
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between text-xs shrink-0">
                  <button
                    onClick={() => {
                      const duplicated = {
                        ...previewEmailItem,
                        id: `em-copy-${Date.now()}`,
                        name: `Duplicado de ${previewEmailItem.name}`,
                        date: 'Hoje às 14:00',
                        selected: 0,
                        openRate: '0,00%',
                        clickRate: '0,00%',
                        bounceRate: '0,00%'
                      };
                      setEmailCampaigns([duplicated, ...emailCampaigns]);
                      setPreviewEmailItem(null);
                      showToast(`Campanha duplicada com sucesso!`);
                    }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition"
                  >
                    Duplicar Campanha
                  </button>

                  <button
                    onClick={() => setPreviewEmailItem(null)}
                    className="px-5 py-2 bg-[#0C3243] hover:bg-slate-900 text-white font-bold rounded-lg transition"
                  >
                    Fechar Visualização
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL: PRÉ-VISUALIZAÇÃO DE TEMPLATE BEE COM ALTERNADOR DESKTOP / MOBILE */}
          {previewTemplateItem && (
            <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setPreviewTemplateItem(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-hidden border border-slate-200 flex flex-col" onClick={(e) => e.stopPropagation()}>
                <div className="p-4 bg-[#0C3243] text-white flex items-center justify-between shrink-0">
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-xs text-[#00C0DB]">Template BEE:</span>
                    <strong className="text-sm">{previewTemplateItem.title}</strong>
                  </div>

                  {/* Alternador Desktop / Mobile no Modal */}
                  <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs font-bold">
                    <button
                      onClick={() => setPreviewDevice('desktop')}
                      className={`px-3 py-1 rounded-md transition ${previewDevice === 'desktop' ? 'bg-[#00C0DB] text-[#0C3243] font-black' : 'text-slate-300'}`}
                    >
                      💻 Desktop
                    </button>
                    <button
                      onClick={() => setPreviewDevice('mobile')}
                      className={`px-3 py-1 rounded-md transition ${previewDevice === 'mobile' ? 'bg-[#00C0DB] text-[#0C3243] font-black' : 'text-slate-300'}`}
                    >
                      📱 Mobile
                    </button>
                  </div>

                  <button onClick={() => setPreviewTemplateItem(null)} className="text-white hover:text-slate-300 font-bold px-2 py-1 text-sm">✕</button>
                </div>

                <div className="p-8 overflow-y-auto max-h-[540px] flex justify-center bg-[#E5E9EC]">
                  <div className={`transition-all duration-200 bg-white rounded-2xl shadow-lg p-6 space-y-4 text-xs ${previewDevice === 'mobile' ? 'max-w-[340px] border-4 border-slate-700' : 'max-w-xl'}`}>
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                      <strong className="text-base font-black text-[#0C3243]">logoipsum</strong>
                      <span className="text-[10px] text-slate-400">Ver no navegador</span>
                    </div>

                    <div className="space-y-2 text-center py-4">
                      <div className="font-black text-xl text-slate-900 leading-tight">
                        {previewTemplateItem.title}
                      </div>
                      <p className="text-slate-500 text-xs leading-relaxed max-w-sm mx-auto">
                        {previewTemplateItem.desc}
                      </p>

                      <div className="pt-4">
                        <button
                          style={{ backgroundColor: previewTemplateItem.color }}
                          className="text-white font-extrabold text-xs px-6 py-2.5 rounded-xl shadow-md uppercase tracking-wider"
                        >
                          Chamada para Ação
                        </button>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100 text-[10px] text-slate-400 text-center">
                      © 2026 Sincomércio Guarulhos · FecomercioSP. Todos os direitos reservados.
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between text-xs shrink-0">
                  <span className="text-slate-500">
                    Categoria: <strong>{previewTemplateItem.category}</strong>
                  </span>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setPreviewTemplateItem(null)}
                      className="px-4 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition"
                    >
                      Voltar ao Catálogo
                    </button>
                    <button
                      onClick={() => {
                        const emailName = prompt(`Nome para sua nova campanha usando o modelo "${previewTemplateItem.title}":`, `${previewTemplateItem.title} - Campanha`);
                        if (emailName) {
                          const newDr = {
                            id: `dr-${Date.now()}`,
                            name: emailName,
                            lastEdited: 'Agora'
                          };
                          setDraftEmails([newDr, ...draftEmails]);
                          setPreviewTemplateItem(null);
                          showToast(`Campanha "${emailName}" criada a partir do modelo!`);
                          navigateTo('emails-sent');
                        }
                      }}
                      className="px-5 py-2 bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold rounded-lg transition shadow-sm"
                    >
                      Usar este Modelo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODAL: PRÉ-VISUALIZAÇÃO COMPLETA DE LANDING PAGE */}'''

if old_preview_modal in content:
    content = content.replace(old_preview_modal, new_modals)
    print("✓ Modais de Visualização de E-mail e Template BEE adicionados!")
else:
    print("⚠️ old_preview_modal não encontrado")

with open('standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("standalone_crm.html atualizado com sucesso com as telas do menu Canais!")
