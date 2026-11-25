# -*- coding: utf-8 -*-
import sys

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Atualizar handleCreateLead para garantir navegação e feedback
old_create_lead = """        setLeads([createdLead, ...leads]);
        setLeadsCount(leadsCount + 1);
        setModalOpen(null);
        setNewLeadForm({ name: '', email: '', company: '', jobTitle: '', phone: '', profile: 'A', tags: '' });
        showToast(`Lead "${createdLead.name}" inserido com sucesso na base!`);"""

new_create_lead = """        setLeads([createdLead, ...leads]);
        setLeadsCount(leadsCount + 1);
        setModalOpen(null);
        setNewLeadForm({ name: '', email: '', company: '', jobTitle: '', phone: '', profile: 'A', tags: '' });
        if (currentRoute !== 'dashboard') {
          navigateTo('leads');
        }
        showToast(`Lead "${createdLead.name}" inserido com sucesso na base!`);"""

if old_create_lead in content:
    content = content.replace(old_create_lead, new_create_lead, 1)
    print("handleCreateLead atualizado com sucesso.")
else:
    print("AVISO: old_create_lead não encontrado exatamente.")

# 2. Atualizar handleCreateEmail para mudar aba para 'rascunhos' e navegar
old_create_email = """        setEmailCampaigns([createdEmail, ...emailCampaigns]);
        setModalOpen(null);
        navigateTo('emails');
        setNewEmailForm({ name: '', subject: '', fromName: 'Sincomércio Guarulhos', fromEmail: 'comunicacao@sincomercioguarulhos.com.br', template: 'single_column', isSmart: true });
        showToast(`Campanha de e-mail "${createdEmail.name}" criada com sucesso no modelo ${newEmailForm.template}!`);"""

new_create_email = """        setEmailCampaigns([createdEmail, ...emailCampaigns]);
        setEmailsTab('rascunhos');
        setModalOpen(null);
        navigateTo('emails');
        setNewEmailForm({ name: '', subject: '', fromName: 'Sincomércio Guarulhos', fromEmail: 'comunicacao@sincomercioguarulhos.com.br', template: 'single_column', isSmart: true });
        showToast(`Campanha de e-mail "${createdEmail.name}" criada com sucesso! Veja em Rascunhos.`);"""

if old_create_email in content:
    content = content.replace(old_create_email, new_create_email, 1)
    print("handleCreateEmail atualizado com sucesso.")
else:
    print("AVISO: old_create_email não encontrado exatamente.")

# 3. Atualizar handleCreateLP para navegar para 'lps'
old_create_lp = """        setLandingPages([createdLp, ...landingPages]);
        setModalOpen(null);
        setNewLpForm({ title: '', category: 'Geração de Leads', slug: '' });
        showToast(`Landing Page "${createdLp.title}" publicada com sucesso!`);"""

new_create_lp = """        setLandingPages([createdLp, ...landingPages]);
        setModalOpen(null);
        navigateTo('lps');
        setNewLpForm({ title: '', category: 'Geração de Leads', slug: '' });
        showToast(`Landing Page "${createdLp.title}" publicada com sucesso!`);"""

if old_create_lp in content:
    content = content.replace(old_create_lp, new_create_lp, 1)
    print("handleCreateLP atualizado com sucesso.")
else:
    print("AVISO: old_create_lp não encontrado exatamente.")

# 4. Atualizar handleCreateForm para navegar para 'forms'
old_create_form = """        setFormsList([createdForm, ...formsList]);
        setModalOpen(null);
        setNewFormForm({ title: '', buttonText: 'Quero Receber' });
        showToast(`Formulário "${createdForm.title}" criado! Código de incorporação disponível.`);"""

new_create_form = """        setFormsList([createdForm, ...formsList]);
        setModalOpen(null);
        navigateTo('forms');
        setNewFormForm({ title: '', buttonText: 'Quero Receber' });
        showToast(`Formulário "${createdForm.title}" criado! Código de incorporação disponível.`);"""

if old_create_form in content:
    content = content.replace(old_create_form, new_create_form, 1)
    print("handleCreateForm atualizado com sucesso.")
else:
    print("AVISO: old_create_form não encontrado exatamente.")

# 5. Atualizar handleCreateSegment para navegar para 'segmentacoes'
old_create_segment = """        setSegmentations([createdSeg, ...segmentations]);
        setModalOpen(null);
        setNewSegmentForm({ title: '', conditionType: 'tag', conditionValue: 'tomador-decisao' });
        showToast(`Segmentação "${createdSeg.title}" criada com ${createdSeg.count} leads qualificados!`);"""

new_create_segment = """        setSegmentations([createdSeg, ...segmentations]);
        setModalOpen(null);
        navigateTo('segmentacoes');
        setNewSegmentForm({ title: '', conditionType: 'tag', conditionValue: 'tomador-decisao' });
        showToast(`Segmentação "${createdSeg.title}" criada com ${createdSeg.count} leads qualificados!`);"""

if old_create_segment in content:
    content = content.replace(old_create_segment, new_create_segment, 1)
    print("handleCreateSegment atualizado com sucesso.")
else:
    print("AVISO: old_create_segment não encontrado exatamente.")

# 6. Atualizar handleCreateCustomField para navegar para 'campos'
old_create_cf = """        setCustomFields([...customFields, createdField]);
        setModalOpen(null);
        setNewFieldForm({ label: '', type: 'Texto', isRequired: false, options: '' });
        showToast(`Campo personalizado "${createdField.label}" criado com sucesso!`);"""

new_create_cf = """        setCustomFields([...customFields, createdField]);
        setModalOpen(null);
        navigateTo('campos');
        setNewFieldForm({ label: '', type: 'Texto', isRequired: false, options: '' });
        showToast(`Campo personalizado "${createdField.label}" criado com sucesso!`);"""

if old_create_cf in content:
    content = content.replace(old_create_cf, new_create_cf, 1)
    print("handleCreateCustomField atualizado com sucesso.")
else:
    print("AVISO: old_create_cf não encontrado exatamente.")

# 7. Tornar o carrossel da Dashboard dinâmico com leads.slice(0, 6) e adicionar botões de ação rápida na Toolbar
old_dash_toolbar = """                    {/* Botões de Ação no Canto Direito (Metas, Etapas, Ajuda) */}
                    <div className="flex items-center space-x-1">"""

new_dash_toolbar = """                    {/* Botões Rápidos de Criação e Ação */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setModalOpen('new-lead')}
                        className="bg-sky-800 hover:bg-sky-900 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition shadow-2xs flex items-center space-x-1.5 cursor-pointer"
                      >
                        <span>+ Inserir Lead</span>
                      </button>
                      <button
                        onClick={() => setModalOpen('new-email')}
                        className="bg-purple-700 hover:bg-purple-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition shadow-2xs flex items-center space-x-1.5 cursor-pointer"
                      >
                        <span>+ Criar E-mail</span>
                      </button>
                      <button
                        onClick={() => setModalOpen('new-lp')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition shadow-2xs flex items-center space-x-1.5 cursor-pointer"
                      >
                        <span>+ Criar Landing Page</span>
                      </button>

                      <div className="w-px h-6 bg-slate-200 mx-1"></div>

                      <button
                        onClick={() => setFunnelDrawer('metas')}
                        className="p-1.5 text-[#0082c4] hover:bg-slate-100 rounded-lg transition"
                        title="Metas do Funil"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="9" strokeWidth="2"/>
                          <circle cx="12" cy="12" r="5" strokeWidth="2"/>
                          <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                        </svg>
                      </button>"""

if old_dash_toolbar in content:
    content = content.replace(old_dash_toolbar, new_dash_toolbar, 1)
    print("Toolbar do Dashboard atualizada com botões de ação rápida.")
else:
    print("AVISO: old_dash_toolbar não encontrado exatamente.")

# 8. Tornar os cards de últimas conversões do dashboard 100% dinâmicos a partir de `leads`
old_dash_carousel = """                    {/* Cards Horizontais dos Leads */}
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
                    </div>"""

new_dash_carousel = """                    {/* Cards Horizontais dos Leads Dinâmicos */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                      {leads.slice(0, 6).map((l) => (
                        <div
                          key={l.id}
                          onClick={() => { setSelectedLeadId(l.id); navigateTo('lead-detail'); }}
                          className="bg-white border border-slate-200 rounded-xl p-3.5 hover:shadow-md transition cursor-pointer hover:border-[#00c5ff] flex flex-col justify-between group min-h-[135px]"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#0077b6] group-hover:underline truncate" title={l.name}>
                              {l.name}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                              Cargo: {l.jobTitle || '-'}
                            </div>
                            <div className="text-[10px] text-slate-600 font-mono bg-slate-50 p-1 rounded mt-2 truncate" title={l.lastEvent || 'conversao-geral'}>
                              {l.lastEvent || 'conversao-geral'}
                            </div>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                            <span>{l.lastConversion || 'Agora'}</span>
                            <span className="font-bold text-emerald-600">{l.score} pts</span>
                          </div>
                        </div>
                      ))}
                    </div>"""

if old_dash_carousel in content:
    content = content.replace(old_dash_carousel, new_dash_carousel, 1)
    print("Carrossel de leads da Dashboard tornado 100% dinâmico.")
else:
    print("AVISO: old_dash_carousel não encontrado exatamente.")

# 9. Conectar as rotas dos submenus que tinham showToast para rotas reais
content = content.replace(
    """<button onClick={() => { showToast('Agendamento de Postagens em Redes Sociais'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Postagem em Mídias Sociais
                      </button>""",
    """<button onClick={() => navigateTo('social')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Postagem em Mídias Sociais
                      </button>"""
)

content = content.replace(
    """<button onClick={() => { showToast('Análise de Performance de Canais'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Análise de Canais
                      </button>""",
    """<button onClick={() => navigateTo('analytics')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Análise de Canais
                      </button>"""
)

content = content.replace(
    """<button onClick={() => { showToast('Higienização da Base ativa'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Higienização da Base</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-extrabold px-1.5 py-0.5 rounded-full uppercase">NOVO</span>
                      </button>""",
    """<button onClick={() => navigateTo('email_validator')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Higienização da Base</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-extrabold px-1.5 py-0.5 rounded-full uppercase">NOVO</span>
                      </button>"""
)

# Sidebar icones diretos
content = content.replace(
    """onClick={() => showToast('Módulo de Mídias Sociais e Anúncios')}
                  className={`p-2.5 rounded-lg transition ${activeFlyoutMenu === 'sociais' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Mídias Sociais""",
    """onClick={() => navigateTo('social')}
                  className={`p-2.5 rounded-lg transition ${currentRoute === 'social' || activeFlyoutMenu === 'sociais' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Mídias Sociais"""
)

content = content.replace(
    """onClick={() => navigateTo('dashboard')}
                  className={`p-2.5 rounded-lg transition ${activeFlyoutMenu === 'analise' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Análise""",
    """onClick={() => navigateTo('analytics')}
                  className={`p-2.5 rounded-lg transition ${currentRoute === 'analytics' || activeFlyoutMenu === 'analise' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Análise"""
)

# Header Settings Gear
content = content.replace(
    """onClick={() => showToast('Configurações da Conta')} className="text-slate-400 hover:text-white transition p-1" title="Configurações""",
    """onClick={() => navigateTo('settings')} className="text-slate-400 hover:text-white transition p-1" title="Configurações"""
)

# Salvar alterações intermediárias
with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Etapa 1 de correções aplicadas com sucesso.")
