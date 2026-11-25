import sys

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Rotas em getRouteFromUrl
old_route_detect = "          // Mapeamento Completo das Rotas de Formulários 1:1 RD Station"
new_route_detect = """          // Mapeamento Completo de Integração de Formulários 1:1 RD Station
          if (path.match(/\\/integracoes\\/formularios\\/\\d+/) || path.includes('form-integration-detail')) return 'form-integration-detail';
          if (path.includes('/integracoes/formulario') || path.includes('/integracoes/formularios') || path.includes('form-integrations')) return 'form-integrations';

          // Mapeamento Completo das Rotas de Formulários 1:1 RD Station"""

if old_route_detect in content:
    content = content.replace(old_route_detect, new_route_detect)
    print("✓ getRouteFromUrl atualizado com form-integrations")
else:
    print("⚠️ old_route_detect não encontrado")
    sys.exit(1)

# 2. Rotas em navigateTo
old_nav_detect = "        // Mapeamento Bidirecional de Formulários"
new_nav_detect = """        // Mapeamento Bidirecional de Integrações de Formulários
        else if (route === 'form-integration-detail') path = `/integracoes/formularios/${activeIntegratedForm ? activeIntegratedForm.id : '646270'}`;
        else if (route === 'form-integrations') path = '/integracoes/formulario';

        // Mapeamento Bidirecional de Formulários"""

if old_nav_detect in content:
    content = content.replace(old_nav_detect, new_nav_detect)
    print("✓ navigateTo atualizado com form-integrations")
else:
    print("⚠️ old_nav_detect não encontrado")
    sys.exit(1)

# 3. Atualizar link no flyout menu de conversão
old_flyout_btn = """                      <button onClick={() => { showToast('Integração de Formulários via Webhook e API'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Integração de Formulários
                      </button>"""

new_flyout_btn = """                      <button onClick={() => navigateTo('form-integrations')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Integração de Formulários
                      </button>"""

if old_flyout_btn in content:
    content = content.replace(old_flyout_btn, new_flyout_btn)
    print("✓ Botão do flyout atualizado para navegar para form-integrations")
else:
    print("⚠️ old_flyout_btn não encontrado exatamente (continuando)")

# 4. Estados de Integração de Formulários em RDStationApp
state_anchor = "      const [activeFormDetail, setActiveFormDetail] = useState({"
new_states = """      // Estados de Integração de Formulários (1:1 RD Station)
      const [integratedFormsList, setIntegratedFormsList] = useState([
        {
          id: '646270',
          name: '/servicos/riscos-de-multas-e-possiveis-processos',
          url: 'https://www.sincomercioguarulhos.com.br/servicos/riscos-de-multas-e-possiveis-processos',
          status: 'active',
          date: '20/05/2025 13:23',
          timezone: '(GMT -03:00)',
          fields: [
            { id: 'f-1', formField: 'email', rdField: 'E-mail', isRequired: true, doNotMatch: false },
            { id: 'f-2', formField: 'city', rdField: 'city', isRequired: false, doNotMatch: false },
            { id: 'f-3', formField: 'name', rdField: 'Nome', isRequired: false, doNotMatch: false },
            { id: 'f-4', formField: 'cnpj_cpf', rdField: 'cnpj_cpf', isRequired: false, doNotMatch: false },
            { id: 'f-5', formField: 'telephone', rdField: 'telephone', isRequired: false, doNotMatch: false },
            { id: 'f-6', formField: 'company_name', rdField: 'company_name', isRequired: false, doNotMatch: false },
          ]
        },
        {
          id: '646271',
          name: '/servicos/servicos-cursos-palestras-e-seminarios',
          url: 'https://www.sincomercioguarulhos.com.br/servicos/servicos-cursos-palestras-e-seminarios#form',
          status: 'active',
          date: '18/03/2025 17:30',
          timezone: '(GMT -03:00)',
          fields: [
            { id: 'f-1', formField: 'email', rdField: 'E-mail', isRequired: true, doNotMatch: false },
            { id: 'f-2', formField: 'nome', rdField: 'Nome', isRequired: false, doNotMatch: false },
            { id: 'f-3', formField: 'telefone', rdField: 'Telefone celular', isRequired: false, doNotMatch: false }
          ]
        },
        {
          id: '646272',
          name: 'home',
          url: 'https://www.sincomercioguarulhos.com.br/',
          status: 'active',
          date: '07/10/2024 10:23',
          timezone: '(GMT -03:00)',
          fields: [
            { id: 'f-1', formField: 'email', rdField: 'E-mail', isRequired: true, doNotMatch: false },
            { id: 'f-2', formField: 'nome', rdField: 'Nome', isRequired: false, doNotMatch: false }
          ]
        },
        {
          id: '646273',
          name: '/servicos/ouvidoria-do-trabalhador',
          url: 'https://www.sincomercioguarulhos.com.br/servicos/ouvidoria-do-trabalhador#form',
          status: 'active',
          date: '16/08/2024 16:10',
          timezone: '(GMT -03:00)',
          fields: [
            { id: 'f-1', formField: 'email', rdField: 'E-mail', isRequired: true, doNotMatch: false },
            { id: 'f-2', formField: 'mensagem', rdField: 'Mensagem (Personalizado)', isRequired: false, doNotMatch: false }
          ]
        },
        {
          id: '646274',
          name: '/hds',
          url: 'https://www.sincomercioguarulhos.com.br/hds',
          status: 'active',
          date: '01/08/2024 13:09',
          timezone: '(GMT -03:00)',
          fields: [
            { id: 'f-1', formField: 'email', rdField: 'E-mail', isRequired: true, doNotMatch: false }
          ]
        },
        {
          id: '646275',
          name: '/servicos/emprega-comercio',
          url: 'https://www.sincomercioguarulhos.com.br/servicos/emprega-comercio',
          status: 'active',
          date: '25/06/2024 20:30',
          timezone: '(GMT -03:00)',
          fields: [
            { id: 'f-1', formField: 'email', rdField: 'E-mail', isRequired: true, doNotMatch: false }
          ]
        }
      ]);
      const [activeIntegratedForm, setActiveIntegratedForm] = useState(null);
      const [integratedFormSearch, setIntegratedFormSearch] = useState('');
      const [integratedFormHelpDrawerOpen, setIntegratedFormHelpDrawerOpen] = useState(false);
      const [integratedFormHelpTab, setIntegratedFormHelpTab] = useState('como_integrar'); // 'como_integrar', 'duvidas'
      const [deactivateIntegrationModalOpen, setDeactivateIntegrationModalOpen] = useState(false);
      const [renameIntegratedFormModalOpen, setRenameIntegratedFormModalOpen] = useState(false);
      const [renamingFormName, setRenamingFormName] = useState('');
      const [activeIntegratedFormMenuId, setActiveIntegratedFormMenuId] = useState(null);
      const [integrationActive, setIntegrationActive] = useState(true);
"""

if state_anchor in content:
    content = content.replace(state_anchor, new_states + "\n" + state_anchor)
    print("✓ Estados de integração de formulários adicionados")
else:
    print("⚠️ state_anchor não encontrado")
    sys.exit(1)

with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Etapa 1 concluída!")
