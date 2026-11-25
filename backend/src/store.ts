import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Workflow, Lead, EmailTemplate, Deal, WorkflowActionDefinition } from './models/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');
const ACTIONS_FILE = path.join(DATA_DIR, 'actions.json');

interface DatabaseSchema {
  workflows: Workflow[];
  leads: Lead[];
  emails: EmailTemplate[];
  deals: Deal[];
  users: Array<{ id: string; name: string; email: string; role: string }>;
}

class Store {
  public workflows: Workflow[] = [];
  public leads: Lead[] = [];
  public emails: EmailTemplate[] = [];
  public deals: Deal[] = [];
  public users: Array<{ id: string; name: string; email: string; role: string }> = [];
  public actionDefinitions: Record<string, WorkflowActionDefinition> = {};

  constructor() {
    this.loadActionDefinitions();
    this.loadDatabase();
  }

  private loadActionDefinitions() {
    try {
      if (fs.existsSync(ACTIONS_FILE)) {
        const raw = fs.readFileSync(ACTIONS_FILE, 'utf-8');
        this.actionDefinitions = JSON.parse(raw);
      }
    } catch (e) {
      console.error('Error loading action definitions:', e);
    }
  }

  private loadDatabase() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const data: DatabaseSchema = JSON.parse(raw);
        this.workflows = data.workflows || [];
        this.leads = data.leads || [];
        this.emails = data.emails || [];
        this.deals = data.deals || [];
        this.users = data.users || [];
        return;
      }
    } catch (e) {
      console.warn('Could not read existing database.json, seeding new data.', e);
    }
    this.seedInitialData();
  }

  public save() {
    try {
      const data: DatabaseSchema = {
        workflows: this.workflows,
        leads: this.leads,
        emails: this.emails,
        deals: this.deals,
        users: this.users,
      };
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error saving database:', e);
    }
  }

  private seedInitialData() {
    const now = new Date().toISOString();

    this.users = [
      { id: 'usr-1', name: 'Gestor de Contas', email: 'contato@suaempresa.com.br', role: 'admin' },
      { id: 'usr-2', name: 'Consultor de Vendas', email: 'vendas@suaempresa.com.br', role: 'sales' },
    ];

    this.emails = [
      {
        id: 'email-1',
        title: 'Boas-vindas - Apresentação da Plataforma',
        subject: 'Bem-vindo ao CRM! Veja seus primeiros passos 🚀',
        body_html: '<h1>Olá {{nome}}!</h1><p>Estamos felizes em ter a <b>{{empresa}}</b> conosco. Clique abaixo para configurar seu primeiro fluxo de automação.</p><p><a href="https://app.suaempresa.com.br/start">Começar Agora</a></p>',
        from_name: 'Equipe de Sucesso do Cliente',
        from_email: 'sucesso@suaempresa.com.br',
        stats: { sent: 142, delivered: 139, opened: 94, clicked: 48 },
        created_at: now,
        updated_at: now,
      },
      {
        id: 'email-2',
        title: 'Nutrição 02 - Case de Sucesso e ROI',
        subject: 'Como aumentar conversões de emails em 4x',
        body_html: '<h1>Descubra o segredo dos líderes de mercado</h1><p>Veja como estruturar segmentações dinâmicas para nunca mais perder leads frios.</p>',
        from_name: 'Especialista em Conversão',
        from_email: 'conteudo@suaempresa.com.br',
        stats: { sent: 98, delivered: 96, opened: 61, clicked: 27 },
        created_at: now,
        updated_at: now,
      },
    ];

    this.leads = [
      {
        id: 'lead-1',
        email: 'carlos.alberto@techcorp.com.br',
        name: 'Carlos Alberto',
        company: 'TechCorp Brasil',
        job_title: 'Diretor Comercial',
        phone: '+55 11 98765-4321',
        lifecycle_stage: 'Oportunidade',
        tags: ['inbound-2026', 'tomador-decisao', 'alta-prioridade'],
        owner_id: 'usr-2',
        owner_name: 'Consultor de Vendas',
        legal_base: 'Consentimento Explícito (LGPD)',
        activity_log: [
          { id: 'act-1', timestamp: now, action: 'Entrou no fluxo de Boas-Vindas' },
          { id: 'act-2', timestamp: now, action: 'Recebeu email: Boas-vindas' },
          { id: 'act-3', timestamp: now, action: 'Abriu email: Boas-vindas' },
          { id: 'act-4', timestamp: now, action: 'Marcado como Oportunidade no Funil' },
        ],
        created_at: now,
        updated_at: now,
      },
      {
        id: 'lead-2',
        email: 'mariana.silva@inovavarejo.com',
        name: 'Mariana Silva',
        company: 'Inova Varejo',
        job_title: 'Head de Marketing',
        phone: '+55 11 99123-8877',
        lifecycle_stage: 'Qualificado',
        tags: ['ebook-conversao', 'marketing-digital'],
        owner_id: 'usr-1',
        owner_name: 'Gestor de Contas',
        legal_base: 'Consentimento Explícito (LGPD)',
        activity_log: [
          { id: 'act-5', timestamp: now, action: 'Baixou material: Guia de Automação' },
          { id: 'act-6', timestamp: now, action: 'Recebeu email: Nutrição 02' },
        ],
        created_at: now,
        updated_at: now,
      },
      {
        id: 'lead-3',
        email: 'rodrigo.mendonca@advocacia.com',
        name: 'Rodrigo Mendonça',
        company: 'Mendonça & Associados',
        job_title: 'Sócio Fundador',
        phone: '+55 11 97766-5544',
        lifecycle_stage: 'Lead',
        tags: ['newsletter-semanal'],
        owner_id: 'usr-1',
        owner_name: 'Gestor de Contas',
        legal_base: 'Legítimo Interesse',
        activity_log: [
          { id: 'act-7', timestamp: now, action: 'Cadastrou-se na Newsletter' },
        ],
        created_at: now,
        updated_at: now,
      },
    ];

    this.deals = [
      {
        id: 'deal-1',
        title: 'Implantação CRM Enterprise - TechCorp',
        lead_id: 'lead-1',
        lead_name: 'Carlos Alberto',
        lead_email: 'carlos.alberto@techcorp.com.br',
        funnel_id: 'funnel-principal',
        stage_id: 'proposal',
        value: 18500,
        owner_id: 'usr-2',
        owner_name: 'Consultor de Vendas',
        status: 'open',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'deal-2',
        title: 'Plano Growth Anual - Inova Varejo',
        lead_id: 'lead-2',
        lead_name: 'Mariana Silva',
        lead_email: 'mariana.silva@inovavarejo.com',
        funnel_id: 'funnel-principal',
        stage_id: 'qualification',
        value: 9600,
        owner_id: 'usr-1',
        owner_name: 'Gestor de Contas',
        status: 'open',
        created_at: now,
        updated_at: now,
      },
    ];

    this.workflows = [
      {
        id: 'wf-boas-vindas-principal',
        name: 'Jornada de Onboarding & Qualificação de Leads',
        created_at: now,
        updated_at: now,
        configurations: {
          priority: '5',
          status: 'active',
          workflow_type: 'LeadNurturing::Workflows::ConcurrentWorkflow',
        },
        entrypoints: [
          {
            id: 'entry-form-conversao',
            type: 'FORM_CONVERSION',
            config: { form_name: 'Formulário Principal de Contato / Demonstração' },
          },
        ],
        nodes: [
          {
            id: 'node-send-welcome',
            type: 'SDEMA',
            data: {
              email_data_id: 'email-1',
              title: 'Enviar Email de Boas-Vindas',
            },
            position: { x: 250, y: 120 },
          },
          {
            id: 'node-wait-2-days',
            type: 'WTDEL',
            data: {
              days: 2,
              hours: 0,
              minutes: 0,
              description: 'Esperar 2 dias',
            },
            position: { x: 250, y: 240 },
          },
          {
            id: 'node-check-opened',
            type: 'CDEMA',
            data: {
              workflow_action_id: 'node-send-welcome',
              event_type: 'opened',
              description: 'Abriu o email de boas-vindas?',
            },
            position: { x: 250, y: 360 },
          },
          {
            id: 'node-create-opportunity',
            type: 'CRMOP',
            data: {
              funnel: 'funnel-principal',
              step: 'qualification',
              owner: 'usr-2',
              description: 'Criar oportunidade no CRM',
            },
            position: { x: 120, y: 500 },
          },
          {
            id: 'node-send-nurture-2',
            type: 'SDEMA',
            data: {
              email_data_id: 'email-2',
              title: 'Enviar Nutrição 02 (Case de Sucesso)',
            },
            position: { x: 380, y: 500 },
          },
        ],
        relations: {
          'entry-form-conversao': { executed: 'node-send-welcome' },
          'node-send-welcome': { executed: 'node-wait-2-days' },
          'node-wait-2-days': { executed: 'node-check-opened' },
          'node-check-opened': {
            true: 'node-create-opportunity',
            false: 'node-send-nurture-2',
          },
        },
        stats: {
          total_leads_entered: 84,
          active_leads: 19,
          completed_leads: 65,
        },
      },
    ];

    this.save();
  }
}

export const db = new Store();
