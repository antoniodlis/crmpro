import re

def main():
    with open('C:\\Datafishing\\standalone_crm.html', 'r', encoding='utf-8') as f:
        c = f.read()

    # 1. Update getRouteFromUrl and navigateTo
    old_nav_block = c[c.find("getRouteFromUrl = () => {"):c.find("const [currentRoute, setCurrentRoute]")]
    new_nav_block = """getRouteFromUrl = () => {
        try {
          const path = window.location.pathname;
          if (path.includes('/landing-pages/') && path.includes('/editar')) return 'lp-editor';
          if (path.match(/\\/landing-pages\\/\\d+/)) return 'lp-details';
          if (path.includes('/landing-pages/nova')) return 'new-lp-page';
          if (path.startsWith('/landing-pages')) return 'lps';

          // Rotas Oficiais de Contatos (RD Station 1:1)
          if (path.startsWith('/leads/novo')) return 'new-lead-page';
          if (path.startsWith('/leads/exportacoes')) return 'lead-exports-page';
          if (path.startsWith('/contact_imports/new')) return 'new-contact-import-page';
          if (path.startsWith('/contact_imports') || path.startsWith('/leads/importacoes')) return 'contact-imports-page';
          if (path.startsWith('/leads/detalhes') || path.match(/\\/leads\\/\\d+/)) return 'lead-detail';
          if (path.startsWith('/segmentation/new') || path.startsWith('/segmentacoes/nova')) return 'segmentation-builder';
          if (path.startsWith('/segmentation') || path.startsWith('/segmentacoes')) return 'segmentacoes';
          if (path.startsWith('/campos-personalizados/novo') || path.startsWith('/campos/novo')) return 'new-custom-field-page';
          if (path.startsWith('/campos-personalizados') || path.startsWith('/campos')) return 'campos';
          if (path.startsWith('/lead-scoring') || path.startsWith('/lead_scoring')) return 'lead_scoring';
          if (path.startsWith('/validador') || path.startsWith('/email-validator')) return 'email_validator';
          if (path.startsWith('/empresas')) return 'empresas-page';
          if (path.startsWith('/leads')) return 'leads';

          // Demais Rotas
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
      };

      """
    c = c.replace(old_nav_block, new_nav_block)
    print("Updated getRouteFromUrl!")

    # 2. Update navigateTo function
    old_nav_fn = c[c.find("const navigateTo = (route) => {"):c.find("const handleSidebarMouseEnter")]
    new_nav_fn = """const navigateTo = (route) => {
        setCurrentRoute(route);
        setActiveFlyoutMenu(null);
        let path = '/';
        if (route === 'lp-editor') path = '/landing-pages/9103501/editar';
        else if (route === 'lp-details') path = '/landing-pages/9103501';
        else if (route === 'new-lp-page') path = '/landing-pages/nova';
        else if (route === 'lps') path = '/landing-pages';
        else if (route === 'leads') path = '/leads';
        else if (route === 'new-lead-page') path = '/leads/novo';
        else if (route === 'lead-exports-page') path = '/leads/exportacoes';
        else if (route === 'contact-imports-page') path = '/contact_imports';
        else if (route === 'new-contact-import-page') path = '/contact_imports/new';
        else if (route === 'lead-detail') path = '/leads/detalhes';
        else if (route === 'segmentacoes') path = '/segmentation/index';
        else if (route === 'segmentation-builder') path = '/segmentation/new';
        else if (route === 'campos') path = '/campos-personalizados';
        else if (route === 'new-custom-field-page') path = '/campos-personalizados/novo';
        else if (route === 'lead_scoring') path = '/lead-scoring';
        else if (route === 'empresas-page') path = '/empresas';
        else if (route === 'email_validator') path = '/validador/email';
        else if (route === 'emails') path = '/email';
        else if (route === 'workflows') path = '/automacao';
        else if (route === 'workflow-editor') path = '/automacao/editor';
        else if (route === 'whatsapp') path = '/whatsapp';
        else if (route === 'social') path = '/midias-sociais';
        else if (route === 'analytics') path = '/analise';
        else if (route === 'crm') path = '/crm';
        else if (route === 'settings') path = '/configuracoes';

        try {
          if (window.location.pathname !== path) {
            window.history.pushState({ route }, '', path);
          }
        } catch (e) {}
      };

      """
    c = c.replace(old_nav_fn, new_nav_fn)
    print("Updated navigateTo function!")

    # 3. Update Contatos flyout menu to use new routes
    old_flyout = c[c.find("activeFlyoutMenu === 'contatos' && ("):c.find("{/* 2. CANAIS */}")]
    new_flyout = """activeFlyoutMenu === 'contatos' && (
                  <div className="py-2 w-64 bg-[#0a1926] text-white rounded-xl shadow-2xl border border-slate-700/60 animate-fadeIn">
                    <div className="px-5 py-2 text-sm font-bold text-[#00C0DB] tracking-wide">
                      Contatos
                    </div>
                    <div className="py-1 space-y-0.5">
                      <button onClick={() => navigateTo('leads')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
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
                      <button onClick={() => navigateTo('segmentation-builder')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Criar Segmentação</span>
                      </button>
                      <button onClick={() => navigateTo('segmentacoes')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Ver Segmentações</span>
                      </button>

                      <div className="border-t border-slate-700/60 my-1.5"></div>

                      <button onClick={() => navigateTo('campos')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Campos Personalizados</span>
                      </button>
                      <button onClick={() => navigateTo('lead_scoring')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Lead Scoring</span>
                      </button>
                      <button onClick={() => { showToast('Lista Inteligente (Disponível no Plano Advanced)'); setActiveFlyoutMenu(null); }} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Lista Inteligente</span>
                        <span className="text-[9px] bg-[#7928CA] text-white font-black px-1.5 py-0.5 rounded uppercase">PLANO ADVANCED</span>
                      </button>
                      <button onClick={() => navigateTo('email_validator')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Validador de E-mail</span>
                        <span className="text-[9px] bg-[#00C0DB] text-[#0C3243] font-black px-1.5 py-0.5 rounded uppercase">NOVO</span>
                      </button>
                    </div>
                  </div>
                )}

                """
    c = c.replace(old_flyout, new_flyout)
    print("Updated Contatos flyout with direct routes!")

    with open('C:\\Datafishing\\standalone_crm.html', 'w', encoding='utf-8') as f:
        f.write(c)

if __name__ == '__main__':
    main()
