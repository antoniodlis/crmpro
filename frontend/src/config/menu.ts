// Menu lógico aprovado do Pasta Pronta (21/12/2026).
// Estrutura única e editável: renomear, reordenar, mostrar/ocultar (visible)
// e mover subtópicos aqui, sem mexer nos componentes.
// NOTA: permissão de gestão precisa ser bloqueada também no servidor;
// `management: true` aqui é apenas organização visual nesta base.
export interface MenuSubItem { id: string; label: string; visible?: boolean; badge?: string }
export interface MenuGroup { id: string; label: string; visible?: boolean; management?: boolean; items: MenuSubItem[] }

export const MENU_GROUPS: MenuGroup[] = [
  { id: 'inicio', label: 'Início', items: [
    { id: 'dashboard', label: 'Mural' },
    { id: 'avisos', label: 'Avisos' },
  ]},
  { id: 'central', label: 'Central', items: [
    { id: 'tarefas', label: 'Tarefas' },
    { id: 'alertas', label: 'Alertas' },
    { id: 'lead-nao-esfria', label: 'Lead não esfria' },
  ]},
  { id: 'leads', label: 'Leads', items: [
    { id: 'leads', label: 'Meus Leads' },
    { id: 'pipeline', label: 'Funil' },
    { id: 'meus-negocios', label: 'Meus Negócios' },
    { id: 'atendimentos', label: 'Atendimentos' },
    { id: 'pos-venda', label: 'Pós-venda' },
    { id: 'reativacao', label: 'Reativação' },
  ]},
  { id: 'prospeccao-ativa', label: 'Prospecção Ativa', items: [
    { id: 'mesa-aberta', label: 'Mesa Aberta', badge: '5 min' },
    { id: 'ligar', label: 'Ligar' },
    { id: 'emails', label: 'Mensagem' },
    { id: 'roteiros', label: 'Roteiros' },
    { id: 'listas', label: 'Listas' },
    { id: 'feedback', label: 'Feedback' },
  ]},
  { id: 'secretaria', label: 'Secretaria', items: [
    { id: 'documentos', label: 'Documentos' },
    { id: 'pasta-cliente', label: 'Pasta do Cliente' },
    { id: 'propostas', label: 'Propostas' },
    { id: 'assinaturas', label: 'Assinaturas' },
    { id: 'sac', label: 'SAC' },
  ]},
  { id: 'imoveis', label: 'Imóveis', items: [
    { id: 'buscar-imoveis', label: 'Buscar' },
    { id: 'terceiros', label: 'Terceiros' },
    { id: 'empreendimentos', label: 'Empreendimentos e Unidades' },
    { id: 'espelho', label: 'Espelho de Disponibilidade' },
    { id: 'reservas', label: 'Reservas' },
    { id: 'pre-cadastros', label: 'Pré-cadastros' },
    { id: 'simulador', label: 'Simulador' },
    { id: 'vistorias', label: 'Vistorias' },
    { id: 'locacao-chaves', label: 'Locação e Chaves' },
  ]},
  { id: 'agenda', label: 'Agenda', items: [
    { id: 'agenda', label: 'Agenda' },
  ]},
  { id: 'universidade', label: 'Universidade Pasta Pronta', items: [
    { id: 'universidade', label: 'Universidade Pasta Pronta' },
  ]},
  { id: 'relatorios', label: 'Relatórios', management: true, items: [
    { id: 'dashboard', label: 'BI' },
    { id: 'ranking', label: 'Ranking' },
    { id: 'metas', label: 'Metas' },
    { id: 'origem', label: 'Origem' },
    { id: 'meta-ads', label: 'Meta' },
    { id: 'comissoes', label: 'Comissões' },
    { id: 'auditoria', label: 'Auditoria' },
    { id: 'nps', label: 'NPS' },
  ]},
  { id: 'equipe', label: 'Equipe', management: true, items: [
    { id: 'corretores', label: 'Corretores' },
    { id: 'equipes', label: 'Equipes' },
    { id: 'utilizadores', label: 'Utilizadores e Papéis' },
  ]},
  { id: 'configuracoes', label: 'Configurações', management: true, items: [
    { id: 'roleta', label: 'Roleta e Rodízio' },
    { id: 'sla', label: 'SLA 5 min' },
    { id: 'workflows', label: 'Automações / Definições do CRM' },
    { id: 'integracoes', label: 'Integrações' },
    { id: 'facebook-instagram', label: 'Facebook e Instagram' },
    { id: 'site-portais', label: 'Site e Portais' },
    { id: 'ia', label: 'IA' },
    { id: 'pagos-desativados', label: 'Pagos desativados' },
  ]},
];

export const TAB_LABELS: Record<string, string> = Object.fromEntries(
  MENU_GROUPS.flatMap((g) => g.items.map((i) => [i.id, i.label])),
);
