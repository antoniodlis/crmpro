# update_routing_and_fullscreen_editor.py
import re

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update initial route detection
old_route_init = '''      // Estado de Navegação Global
      const [currentRoute, setCurrentRoute] = useState('dashboard'); '''

new_route_init = '''      // Função de detecção de rota pela URL oficial do RD Station
      const getRouteFromUrl = () => {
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
      };

      // Estado de Navegação Global sincronizado com a URL
      const [currentRoute, setCurrentRoute] = useState(getRouteFromUrl);'''

if old_route_init in content:
    content = content.replace(old_route_init, new_route_init, 1)
    print("SUCCESS: Route init replaced!")
else:
    print("Warning: old_route_init not found, checking substring...")
    idx = content.find("const [currentRoute, setCurrentRoute] = useState")
    print("Found at:", idx)

# 2. Update navigateTo to synchronize URL with window.history.pushState
old_nav = '''      const navigateTo = (route) => {
        setCurrentRoute(route);
        setActiveFlyoutMenu(null);
      };'''

new_nav = '''      const navigateTo = (route) => {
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
      };

      useEffect(() => {
        const handlePopState = () => {
          setCurrentRoute(getRouteFromUrl());
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
      }, []);'''

if old_nav in content:
    content = content.replace(old_nav, new_nav, 1)
    print("SUCCESS: navigateTo replaced with URL sync!")
else:
    print("Warning: old_nav not found!")

with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated standalone_crm.html")
