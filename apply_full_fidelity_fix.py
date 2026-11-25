# apply_full_fidelity_fix.py
import re

with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update getRouteFromUrl
old_get_route = r'''      const getRouteFromUrl = () => {
        try {
          const path = window.location.pathname;
          if (path.includes('/editar')) return 'lp-editor';
          if (path.match(/\/landing-pages\/\d+/)) return 'lp-details';
          if (path.includes('/landing-pages/nova')) return 'new-lp-page';
          if (path.startsWith('/landing-pages')) return 'lps';
          if (path.startsWith('/leads/detalhes')) return 'lead-detail';
          if (path.startsWith('/leads')) return 'leads';
          if (path.startsWith('/email')) return 'emails';
          if (path.startsWith('/automacao/editor') || path.startsWith('/workflows/editor')) return 'workflow-editor';
          if (path.startsWith('/automacao') || path.startsWith('/workflows')) return 'workflows';
          if (path.startsWith('/whatsapp')) return 'whatsapp';
          if (path.startsWith('/midias-sociais')) return 'social';
          if (path.startsWith('/analise')) return 'analytics';
          if (path.startsWith('/crm') || path.startsWith('/vender')) return 'crm';
          if (path.startsWith('/configuracoes')) return 'settings';
        } catch (e) {}
        return 'dashboard';
      };'''

new_get_route = r'''      const getRouteFromUrl = () => {
        try {
          const rawPath = window.location.pathname;
          const hashPath = window.location.hash.replace('#', '');
          const path = (rawPath && rawPath !== '/' ? rawPath : hashPath) || '/';
          
          if (path.includes('/editar') || path.includes('lp-editor')) return 'lp-editor';
          if (path.includes('/landing-pages/nova') || path.includes('new-lp-page')) return 'new-lp-page';
          if (path.match(/\/landing-pages\/\d+/) || path.includes('lp-details')) return 'lp-details';
          if (path.startsWith('/landing-pages') || path.includes('lps')) return 'lps';
          
          // Mapeamento Completo das 7 URLs Oficiais do Menu Contatos
          if (path.startsWith('/leads/detalhes') || path.includes('lead-detail')) return 'lead-detail';
          if (path.startsWith('/leads/novo') || path.includes('new-lead-page')) return 'new-lead-page';
          if (path.startsWith('/leads/exportacoes') || path.includes('lead-exports-page')) return 'lead-exports-page';
          if (path.startsWith('/contact_imports/new') || path.includes('new-contact-import-page')) return 'new-contact-import-page';
          if (path.startsWith('/contact_imports') || path.includes('contact-imports-page')) return 'contact-imports-page';
          if (path.startsWith('/segmentation/new') || path.includes('segmentation-builder')) return 'segmentation-builder';
          if (path.startsWith('/segmentation') || path.includes('segmentacoes')) return 'segmentacoes';
          if (path.startsWith('/campos-personalizados/novo') || path.includes('new-custom-field-page')) return 'new-custom-field-page';
          if (path.startsWith('/campos-personalizados') || path.includes('campos')) return 'campos';
          if (path.startsWith('/lead-scoring') || path.includes('lead_scoring')) return 'lead_scoring';
          if (path.startsWith('/leads')) return 'leads';
          
          if (path.startsWith('/email')) return 'emails';
          if (path.startsWith('/automacao/editor') || path.startsWith('/workflows/editor') || path.includes('workflow-editor')) return 'workflow-editor';
          if (path.startsWith('/automacao') || path.startsWith('/workflows')) return 'workflows';
          if (path.startsWith('/whatsapp')) return 'whatsapp';
          if (path.startsWith('/midias-sociais') || path.includes('social')) return 'social';
          if (path.startsWith('/analise') || path.includes('analytics')) return 'analytics';
          if (path.startsWith('/crm') || path.startsWith('/vender')) return 'crm';
          if (path.startsWith('/configuracoes') || path.includes('settings')) return 'settings';
        } catch (e) {}
        return 'dashboard';
      };'''

if old_get_route in content:
    content = content.replace(old_get_route, new_get_route)
    print("✓ getRouteFromUrl atualizado com sucesso!")
else:
    print("⚠️ getRouteFromUrl não encontrado exatamente.")

# 2. Update navigateTo
old_navigate_to = r'''      const navigateTo = (route) => {
        setCurrentRoute(route);
        setActiveFlyoutMenu(null);
        let path = '/';
        if (route === 'lp-editor') path = '/landing-pages/9103501/editar';
        else if (route === 'lp-details') path = '/landing-pages/9103501';
        else if (route === 'new-lp-page') path = '/landing-pages/nova';
        else if (route === 'lps') path = '/landing-pages';
        else if (route === 'leads') path = '/leads';
        else if (route === 'lead-detail') path = '/leads/detalhes';
        else if (route === 'emails') path = '/email';
        else if (route === 'workflows') path = '/automacao';
        else if (route === 'workflow-editor') path = '/automacao/editor';
        else if (route === 'whatsapp') path = '/whatsapp';
        else if (route === 'social') path = '/midias-sociais';
        else if (route === 'analytics') path = '/analise/canais';
        else if (route === 'crm') path = '/crm';
        else if (route === 'settings') path = '/configuracoes';
        else if (route === 'dashboard') path = '/';

        try {
          if (window.location.pathname !== path) {
            window.history.pushState({ route }, '', path);
          }
        } catch (e) {}
      };'''

new_navigate_to = r'''      const navigateTo = (route) => {
        setCurrentRoute(route);
        setActiveFlyoutMenu(null);
        let path = '/';
        if (route === 'lp-editor') path = '/landing-pages/9103501/editar';
        else if (route === 'lp-details') path = '/landing-pages/9103501';
        else if (route === 'new-lp-page') path = '/landing-pages/nova';
        else if (route === 'lps') path = '/landing-pages';
        
        // Mapeamento Bidirecional das 7 Rotas de Contatos
        else if (route === 'leads') path = '/leads';
        else if (route === 'new-lead-page') path = '/leads/novo';
        else if (route === 'lead-exports-page') path = '/leads/exportacoes';
        else if (route === 'contact-imports-page') path = '/contact_imports';
        else if (route === 'new-contact-import-page') path = '/contact_imports/new';
        else if (route === 'segmentacoes') path = '/segmentation/index';
        else if (route === 'segmentation-builder') path = '/segmentation/new';
        else if (route === 'campos') path = '/campos-personalizados';
        else if (route === 'new-custom-field-page') path = '/campos-personalizados/novo';
        else if (route === 'lead_scoring') path = '/lead-scoring';
        else if (route === 'lead-detail') path = '/leads/detalhes';
        
        else if (route === 'emails') path = '/email';
        else if (route === 'workflows') path = '/automacao';
        else if (route === 'workflow-editor') path = '/automacao/editor';
        else if (route === 'whatsapp') path = '/whatsapp';
        else if (route === 'social') path = '/midias-sociais';
        else if (route === 'analytics') path = '/analise/canais';
        else if (route === 'crm') path = '/crm';
        else if (route === 'settings') path = '/configuracoes';
        else if (route === 'dashboard') path = '/';

        try {
          if (window.location.protocol === 'file:') {
            window.location.hash = path.replace('/', '#');
          } else if (window.location.pathname !== path) {
            window.history.pushState({ route }, '', path);
          }
        } catch (e) {}
      };'''

if old_navigate_to in content:
    content = content.replace(old_navigate_to, new_navigate_to)
    print("✓ navigateTo atualizado com sucesso!")
else:
    print("⚠️ navigateTo não encontrado exatamente.")

# 3. Update Contatos flyout menu items
old_contatos_flyout = r'''                      <button onClick={() => navigateTo('leads')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Base de Leads</span>
                      </button>
                      <button onClick={() => { setModalOpen('export-leads'); setActiveFlyoutMenu(null); }} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Exportação de Leads</span>
                      </button>
                      <button onClick={() => { setModalOpen('import-leads'); setActiveFlyoutMenu(null); }} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Importação de Leads</span>
                      </button>

                      <div className="border-t border-slate-700/60 my-1.5"></div>

                      <div className="px-5 pt-1.5 pb-1 text-xs font-bold text-slate-300">
                        Segmentação
                      </div>
                      <button onClick={() => navigateTo('segmentacoes')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Criar Segmentação</span>
                      </button>

                      <div className="border-t border-slate-700/60 my-1.5"></div>

                      <button onClick={() => navigateTo('campos')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Campos Personalizados</span>
                      </button>
                      <button onClick={() => navigateTo('lead_scoring')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Lead Scoring</span>
                      </button>'''

new_contatos_flyout = r'''                      <button onClick={() => navigateTo('leads')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Base de Leads</span>
                      </button>
                      <button onClick={() => navigateTo('lead-exports-page')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Exportação de Leads</span>
                      </button>
                      <button onClick={() => navigateTo('contact-imports-page')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Importação de Leads</span>
                      </button>

                      <div className="border-t border-slate-700/60 my-1.5"></div>

                      <div className="px-5 pt-1.5 pb-1 text-xs font-bold text-slate-300">
                        Segmentação
                      </div>
                      <button onClick={() => navigateTo('segmentacoes')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Segmentações de Leads</span>
                      </button>
                      <button onClick={() => navigateTo('segmentation-builder')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>+ Criar Segmentação</span>
                        <span className="text-[10px] text-[#00C0DB] font-bold">Construtor</span>
                      </button>

                      <div className="border-t border-slate-700/60 my-1.5"></div>

                      <button onClick={() => navigateTo('campos')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Campos Personalizados</span>
                      </button>
                      <button onClick={() => navigateTo('lead_scoring')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Lead Scoring</span>
                      </button>'''

if old_contatos_flyout in content:
    content = content.replace(old_contatos_flyout, new_contatos_flyout)
    print("✓ Contatos Flyout menu atualizado com sucesso!")
else:
    print("⚠️ Contatos Flyout menu não encontrado exatamente.")

# 4. In RDStationApp: when route is lp-editor or lp-details and selectedLp is the default, ensure lp-encontro is selected if path has 9103501
old_lp_editor_route = r'''      if (currentRoute === 'lp-editor') {
        const lpItem = selectedLp || landingPages[0];'''

new_lp_editor_route = r'''      if (currentRoute === 'lp-editor') {
        const lpItem = selectedLp || landingPages.find(l => l.id === 'lp-encontro') || landingPages[0];'''

if old_lp_editor_route in content:
    content = content.replace(old_lp_editor_route, new_lp_editor_route)
    print("✓ currentRoute === 'lp-editor' seleciona lp-encontro por padrão!")

with open('standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Gravação de standalone_crm.html concluída.")
