# apply_lp_patch.py
import build_lp_jsx

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. State replacement
state_marker_start = '      // Landing Pages\n      const [landingPages, setLandingPages] = useState(['
state_marker_end = '      // Formulários\n      const [formsList, setFormsList] = useState(['

s_start = content.find(state_marker_start)
s_end = content.find(state_marker_end, s_start)

if s_start == -1 or s_end == -1:
    print(f"Error: state markers not found! ({s_start}, {s_end})")
    exit(1)

new_states_code = '''      // Landing Pages Oficiais do RD Station
      const [landingPages, setLandingPages] = useState([
        {
          id: 'lp-encontro',
          title: 'encontro contabildades',
          slug: 'encontrocontabilidades',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 110,
          conversions: 59,
          rate: '54%',
          trendVisitors: 'up',
          trendLeads: 'up',
          status: 'Publicada',
          date: '12/11/2026 15:00 · (GMT -03:00)',
          themeColor: '#0c3243',
          eventTag: '2° ENCONTRO DE CONTADORES',
          headline: 'Orientações sobre jornada de trabalho 5x2 no comércio varejista',
          eventDate: '17/11/2026',
          eventTime: '14h00',
          eventLocation: 'Rua Caraguatatuba n°17 Centro - Guarulhos (Estacionamento próprio no local!)',
          eventNotice: 'A participação será confirmada por e-mail, no dia 16/11/2026 (segunda-feira).',
          ctaText: 'FAZER INSCRIÇÃO',
          formTitle: 'Faça sua inscrição!',
          formSubtitle: 'VAGAS LIMITADAS',
          formNotice: 'Somente 40 vagas',
          channels: [
            { name: 'Tráfego Direto', desc: 'Endereço inserido diretamente no navegador', visitors: 48, leads: 33, rate: '69%' },
            { name: 'Email', desc: 'Links em campanhas de email marketing', visitors: 7, leads: 2, rate: '29%' },
            { name: 'Referências', desc: 'Sites ou páginas fora do domínio configurado', visitors: 6, leads: 1, rate: '17%' },
            { name: 'Redes Sociais', desc: 'Links em redes sociais como Instagram, Facebook', visitors: 2, leads: 0, rate: '0%' },
            { name: 'Busca Orgânica', desc: 'Mecanismos de busca do Google e Bing', visitors: 0, leads: 0, rate: '0%' },
            { name: 'Mídia Paga', desc: 'Anúncios pagos no Google Ads e Meta Ads', visitors: 0, leads: 0, rate: '0%' }
          ],
          leadsList: [
            { name: 'Silas Ferreira da Silva', email: 'silas.rh@bmpbeneficios.com.br', company: 'BMP Utilidades Domésticas S/A', date: '17/11/2026 às 00:58' },
            { name: 'Ana Paula Botelho', email: 'anapaula@botelhocontabil.com.br', company: 'Contabilidade Botelho & Associados', date: '16/11/2026 às 16:31' },
            { name: 'Aline Dias Menandro Hashioko', email: 'aline@controllercondominios.com.br', company: 'Controller Administradora de Condominios Ltda', date: '16/11/2026 às 15:12' },
            { name: 'Daniela Beatriz Souza', email: 'daniela.souza@guarulhoslog.com.br', company: 'Guarulhos Logística e Cargas', date: '16/11/2026 às 14:00' },
            { name: 'Claudineia Paquiel', email: 'claudineia@rhpaquiel.com.br', company: 'Paquiel RH & Gestão', date: '15/11/2026 às 18:22' },
            { name: 'Michelly Amanda Goularte', email: 'michelly@goularteassessoria.com.br', company: 'Goularte Assessoria Contábil', date: '15/11/2026 às 11:45' },
            { name: 'Ademilsa de Oliveira', email: 'ademilsa@oliveiracontabil.com.br', company: 'Oliveira & Filhos Contabilidade', date: '14/11/2026 às 17:10' },
            { name: 'Silvania Maria da Silva', email: 'silvania@sindicalcont.com.br', company: 'Sindical Assessoria e Gestão', date: '14/11/2026 às 10:20' },
            { name: 'Bruna Vieira Santos', email: 'bruna@vieiraempresarial.com.br', company: 'Vieira Empresarial Ltda', date: '13/11/2026 às 16:05' },
            { name: 'Sebastião Cláudio Mendes', email: 'sebastiao@mendesauditores.com.br', company: 'Mendes & Associados Auditores', date: '13/11/2026 às 09:15' }
          ]
        },
        {
          id: 'lp-1',
          title: 'Telemedicina e Benefícios para Empresas',
          slug: 'telemedicina-beneficios-2026',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 1420,
          conversions: 58,
          rate: '4,08%',
          trendVisitors: 'up',
          trendLeads: 'up',
          status: 'Publicada',
          date: '11/09/2026 14:20 · (GMT -03:00)',
          themeColor: '#002238',
          eventTag: 'BENEFÍCIOS CORPORATIVOS',
          headline: 'Garanta telemedicina de qualidade com condições exclusivas para seus colaboradores',
          eventDate: 'Atendimento Imediato',
          eventTime: '24h',
          eventLocation: 'Plataforma Online Sincomércio',
          eventNotice: 'Válido para todas as empresas do comércio de Guarulhos e região.',
          ctaText: 'Solicitar Atendimento Sindical',
          formTitle: 'Solicite uma proposta',
          formSubtitle: 'CONDIÇÕES ESPECIAIS',
          formNotice: 'Atendimento em até 2 horas',
          channels: [
            { name: 'Tráfego Direto', desc: 'Endereço inserido diretamente no navegador', visitors: 820, leads: 32, rate: '3,9%' },
            { name: 'Email', desc: 'Links em campanhas de email marketing', visitors: 350, leads: 18, rate: '5,1%' },
            { name: 'Mídia Paga', desc: 'Anúncios pagos no Google Ads e Meta Ads', visitors: 250, leads: 8, rate: '3,2%' }
          ],
          leadsList: [
            { name: 'Carlos Eduardo Ramos', email: 'carlos.rh@industriaramos.com.br', company: 'Ramos Indústria de Alimentos', date: '16/11/2026 às 11:20' },
            { name: 'Fernanda Lima', email: 'fernanda@comerciallima.com.br', company: 'Comercial Lima de Embalagens', date: '15/11/2026 às 14:40' }
          ]
        },
        {
          id: 'lp-2',
          title: 'Curso e Certificação NR-1 Segurança do Trabalho',
          slug: 'curso-nr1-seguranca',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 890,
          conversions: 66,
          rate: '7,41%',
          trendVisitors: 'up',
          trendLeads: 'up',
          status: 'Publicada',
          date: '07/04/2025 10:15 · (GMT -03:00)',
          themeColor: '#0082c4',
          eventTag: 'CURSO PRESENCIAL & ONLINE',
          headline: 'Certificação Oficial NR-1 para Empresas de Guarulhos e Região',
          eventDate: '25/11/2026',
          eventTime: '09h00',
          eventLocation: 'Auditório Principal Sincomércio',
          eventNotice: 'Certificado oficial válido em todo o território nacional.',
          ctaText: 'Garantir Vaga no Curso',
          formTitle: 'Inscreva-se no Treinamento',
          formSubtitle: 'TURMA COM VAGAS LIMITADAS',
          formNotice: 'Inscrições abertas',
          channels: [
            { name: 'Email', desc: 'Links em campanhas de email marketing', visitors: 520, leads: 42, rate: '8,0%' },
            { name: 'Tráfego Direto', desc: 'Endereço inserido diretamente no navegador', visitors: 370, leads: 24, rate: '6,4%' }
          ],
          leadsList: [
            { name: 'Mariana Duarte', email: 'mariana@segurancaduarte.com.br', company: 'Duarte Engenharia & Segurança', date: '14/11/2026 às 15:30' }
          ]
        },
        {
          id: 'lp-3',
          title: 'Adesão Convenção Coletiva e Tabela Salarial',
          slug: 'convencao-coletiva-salarial',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 2150,
          conversions: 112,
          rate: '5,20%',
          trendVisitors: 'down',
          trendLeads: 'up',
          status: 'Publicada',
          date: '15/01/2026 16:45 · (GMT -03:00)',
          themeColor: '#059669',
          eventTag: 'HOMOLOGAÇÃO 2026/2027',
          headline: 'Convenção Coletiva Homologada e Tabela de Pisos Atualizada',
          eventDate: 'Vigência 2026',
          eventTime: 'Horário Comercial',
          eventLocation: 'Departamento Jurídico Sindical',
          eventNotice: 'Acesso imediato para empresas associadas e contabilidades.',
          ctaText: 'Baixar Tabela Salarial',
          formTitle: 'Baixar documento oficial',
          formSubtitle: 'DOCUMENTO OFICIAL',
          formNotice: 'Download instantâneo',
          channels: [
            { name: 'Tráfego Direto', desc: 'Endereço inserido diretamente no navegador', visitors: 1400, leads: 76, rate: '5,4%' },
            { name: 'Email', desc: 'Links em campanhas de email marketing', visitors: 750, leads: 36, rate: '4,8%' }
          ],
          leadsList: [
            { name: 'Roberto Siqueira', email: 'roberto@siqueiracontabil.com.br', company: 'Siqueira Contabilidade', date: '13/11/2026 às 10:15' }
          ]
        },
        {
          id: 'lp-4',
          title: 'Inscrição Escola de Negócios Sindical',
          slug: 'escola-negocios-inscricoes',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 420,
          conversions: 7,
          rate: '1,66%',
          trendVisitors: 'down',
          trendLeads: 'down',
          status: 'Rascunho',
          date: '26/11/2024 11:00 · (GMT -03:00)',
          themeColor: '#7c3aed',
          eventTag: 'EDUCAÇÃO EMPREENDEDORA',
          headline: 'Acelere o crescimento do seu negócio com nossos especialistas',
          eventDate: 'Em breve',
          eventTime: 'A definir',
          eventLocation: 'Sincomércio Guarulhos',
          eventNotice: 'Aguardando publicação oficial da grade curricular.',
          ctaText: 'Fazer Pré-Inscrição',
          formTitle: 'Pré-inscrição gratuita',
          formSubtitle: 'LISTA DE ESPERA',
          formNotice: 'Receba o aviso em primeira mão',
          channels: [],
          leadsList: []
        }
      ]);

      // Estados de Filtro e Visualização de Landing Pages
      const [lpConversionFilter, setLpConversionFilter] = useState('30days');
      const [lpStatusTab, setLpStatusTab] = useState('todas');
      const [lpSearchQuery, setLpSearchQuery] = useState('');
      const [lpDomainFilter, setLpDomainFilter] = useState('todos');
      const [activeLpMenuId, setActiveLpMenuId] = useState(null);
      const [showGa4Banner, setShowGa4Banner] = useState(true);
      const [activeHeaderMenu, setActiveHeaderMenu] = useState(false);
      const [lpDatePickerOpen, setLpDatePickerOpen] = useState(false);

      // Estados da Tela de Detalhes da Landing Page (/lp-details)
      const [lpDetailsTab, setLpDetailsTab] = useState('dados_consolidados');
      const [lpDetailsChartType, setLpDetailsChartType] = useState('bar');
      const [lpDrawerOpen, setLpDrawerOpen] = useState(null);

      // Estados do Editor Visual de Landing Page (/lp-editor)
      const [selectedLp, setSelectedLp] = useState(null);
      const [lpEditorDevice, setLpEditorDevice] = useState('desktop');
      const [lpEditorActiveTool, setLpEditorActiveTool] = useState('gear');
      const [lpEditorWidth, setLpEditorWidth] = useState('compact');
      const [lpEditorShowGrids, setLpEditorShowGrids] = useState(false);
      const [lpEditorSelectedElement, setLpEditorSelectedElement] = useState('headline');
      const [lpTemplateCategory, setLpTemplateCategory] = useState('todas');
      const [lpTemplateSearch, setLpTemplateSearch] = useState('');

      // Catálogo de Modelos Oficiais de Landing Pages do RD Station
      const lpTemplatesCatalog = [
        {
          id: 'tpl-1',
          name: 'Inscrição para Cursos e Treinamentos Sindicais',
          category: 'eventos',
          badge: 'Mais Utilizado',
          color: '#002238',
          headline: 'Capacite sua equipe com certificações exclusivas de Segurança e Gestão',
          cta: 'Garantir Minha Vaga Gratuita',
          desc: 'Layout otimizado para inscrição rápida com formulário direto de 3 campos.'
        },
        {
          id: 'tpl-2',
          name: 'Adesão aos Benefícios e Convênios Empresariais',
          category: 'venda',
          badge: 'Alta Conversão',
          color: '#0082c4',
          headline: 'Reduza custos com planos de saúde, telemedicina e parcerias sindicais',
          cta: 'Solicitar Tabela de Convênios',
          desc: 'Template de vendas focado em benefícios empresariais e conversão B2B.'
        },
        {
          id: 'tpl-3',
          name: 'Download do Guia Trabalhista e Tabela Salarial 2026',
          category: 'leads',
          badge: 'Geração de Leads',
          color: '#059669',
          headline: 'Tenha em mãos todos os pisos e homologações da Convenção Coletiva',
          cta: 'Baixar Guia em PDF',
          desc: 'Página de captura clássica com entrega imediata de e-book ou documento.'
        },
        {
          id: 'tpl-4',
          name: 'Webinar e Encontro com Especialistas Jurídicos',
          category: 'eventos',
          badge: 'Ao Vivo',
          color: '#7c3aed',
          headline: 'Tire suas dúvidas ao vivo com advogados trabalhistas do Sincomércio',
          cta: 'Inscrever-se no Webinar',
          desc: 'Estrutura com cronômetro regressivo, palestrantes e formulário de inscrição.'
        },
        {
          id: 'tpl-5',
          name: 'Diagnóstico Tributário e Consultoria Gratuita',
          category: 'venda',
          badge: 'Consultoria B2B',
          color: '#ea580c',
          headline: 'Descubra oportunidades de recuperação fiscal para sua empresa',
          cta: 'Agendar Diagnóstico Gratuito',
          desc: 'Formulário qualificador para agendamento de reuniões comerciais.'
        }
      ];\n\n'''

content = content[:s_start] + new_states_code + content[s_end:]

# 2. Routes replacement
route_marker_start = '              {/* ======================================================== */}\n              {currentRoute === \'lps\' && ('
route_marker_end = '              {/* ======================================================== */}\n              {currentRoute === \'forms\' && ('

r_start = content.find(route_marker_start)
r_end = content.find(route_marker_end, r_start)

if r_start == -1 or r_end == -1:
    print(f"Error: route markers not found! ({r_start}, {r_end})")
    exit(1)

new_routes_jsx = build_lp_jsx.get_lp_jsx() + '\n\n'
content = content[:r_start] + new_routes_jsx + content[r_end:]

with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("SUCCESS: standalone_crm.html updated with complete Landing Pages suite!")
