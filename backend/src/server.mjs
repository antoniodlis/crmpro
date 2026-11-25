import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const ACTIONS_FILE = path.join(DATA_DIR, 'actions.json');
const DB_FILE = path.join(DATA_DIR, 'database.json');
const FRONTEND_DIST = path.join(__dirname, '../../frontend/dist');

// Helper para renderização de templates com variáveis dinâmicas e tracking
const TRANSPARENT_GIF_PIXEL = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');

function renderEmailTemplate(templateHtml, subject, lead, emailId) {
  const firstName = (lead?.name || '').split(' ')[0] || 'Cliente';
  let renderedSubject = (subject || '')
    .replace(/\{\{nome\}\}/gi, lead?.name || 'Cliente')
    .replace(/\{\{primeiro_nome\}\}/gi, firstName)
    .replace(/\{\{empresa\}\}/gi, lead?.company || 'sua empresa')
    .replace(/\{\{cargo\}\}/gi, lead?.job_title || 'profissional')
    .replace(/\{\{email\}\}/gi, lead?.email || '');

  let renderedHtml = (templateHtml || '')
    .replace(/\{\{nome\}\}/gi, lead?.name || 'Cliente')
    .replace(/\{\{primeiro_nome\}\}/gi, firstName)
    .replace(/\{\{empresa\}\}/gi, lead?.company || 'sua empresa')
    .replace(/\{\{cargo\}\}/gi, lead?.job_title || 'profissional')
    .replace(/\{\{email\}\}/gi, lead?.email || '');

  if (lead && emailId) {
    const trackingPixel = `<img src="http://localhost:4000/api/track/open/${lead.id}/${emailId}" width="1" height="1" style="display:none;" alt="" />`;
    renderedHtml += `\n${trackingPixel}`;
  }

  return { subject: renderedSubject, html: renderedHtml };
}

// Carrega as 46 ações do catálogo extraído do HAR
let actionDefinitions = {};
try {
  if (fs.existsSync(ACTIONS_FILE)) {
    actionDefinitions = JSON.parse(fs.readFileSync(ACTIONS_FILE, 'utf-8'));
  }
} catch (e) {
  console.error('Erro ao ler actions.json:', e);
}

// Carrega ou inicializa a base de dados
let db = {
  workflows: [],
  leads: [],
  emails: [],
  deals: [],
  users: [
    { id: 'usr-1', name: 'Gestor de Contas', email: 'contato@suaempresa.com.br', role: 'admin' },
    { id: 'usr-2', name: 'Consultor de Vendas', email: 'vendas@suaempresa.com.br', role: 'sales' },
  ],
};

function saveDb() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (e) {
    console.error('Erro ao salvar database.json:', e);
  }
}

function initDb() {
  if (fs.existsSync(DB_FILE)) {
    try {
      db = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
      return;
    } catch (e) {}
  }

  const now = new Date().toISOString();
  db.emails = [
    {
      id: 'email-1',
      title: 'Boas-vindas - Apresentação da Plataforma',
      subject: 'Bem-vindo ao CRM! Veja seus primeiros passos 🚀',
      body_html: '<h1>Olá {{nome}}!</h1><p>Estamos felizes em ter a <b>{{empresa}}</b> conosco. Clique abaixo para configurar seu primeiro fluxo de automação.</p><p><a href=\"#\">Começar Agora</a></p>',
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

  db.leads = [
    {
      id: 'lead-1',
      email: 'carlos.alberto@techcorp.com.br',
      name: 'Carlos Alberto',
      company: 'TechCorp Brasil',
      job_title: 'Diretor Comercial',
      phone: '+55 11 98765-4321',
      lifecycle_stage: 'Oportunidade',
      tags: ['inbound-2026', 'tomador-decisao', 'alta-prioridade'],
      lead_scoring: { profile: 'A', score: 85 },
      custom_fields: {
        website: 'https://techcorp.com.br',
        city: 'São Paulo',
        state: 'SP',
        segment: 'Tecnologia B2B',
        employees: '50-200',
        utm_source: 'google',
        utm_medium: 'cpc',
        utm_campaign: 'crm-enterprise-2026'
      },
      owner_id: 'usr-2',
      owner_name: 'Consultor de Vendas',
      legal_base: 'Consentimento Explícito (LGPD)',
      activity_log: [
        { id: 'act-1', timestamp: now, action: 'Entrou no workflow: Onboarding' },
        { id: 'act-2', timestamp: now, action: 'Email enviado: Boas-vindas' },
        { id: 'act-3', timestamp: now, action: 'Abriu email: Boas-vindas (+15 pontos de interesse)' },
        { id: 'act-4', timestamp: now, action: 'Oportunidade criada no CRM no funil de vendas' },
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
      lead_scoring: { profile: 'B', score: 60 },
      custom_fields: {
        website: 'https://inovavarejo.com',
        city: 'Curitiba',
        state: 'PR',
        segment: 'Varejo / E-commerce',
        employees: '20-50',
        utm_source: 'linkedin',
        utm_medium: 'social',
        utm_campaign: 'guia-automacao-2026'
      },
      owner_id: 'usr-1',
      owner_name: 'Gestor de Contas',
      legal_base: 'Consentimento Explícito (LGPD)',
      activity_log: [
        { id: 'act-5', timestamp: now, action: 'Baixou material: Guia de Automação' },
        { id: 'act-6', timestamp: now, action: 'Email enviado: Nutrição 02' },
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
      lead_scoring: { profile: 'C', score: 25 },
      custom_fields: {
        website: 'https://mendoncaadvogados.com.br',
        city: 'Belo Horizonte',
        state: 'MG',
        segment: 'Serviços Jurídicos',
        employees: '5-15',
        utm_source: 'organico',
        utm_medium: 'blog',
        utm_campaign: 'artigo-lgpd'
      },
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

  db.deals = [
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

  db.workflows = [
    {
      id: 'wf-onboarding-01',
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
          position: { x: 300, y: 80 },
        },
        {
          id: 'node-wait-2-days',
          type: 'WTDEL',
          data: {
            days: 2,
            hours: 0,
            minutes: 0,
            title: 'Esperar 2 dias',
          },
          position: { x: 300, y: 220 },
        },
        {
          id: 'node-check-opened',
          type: 'CDEMA',
          data: {
            workflow_action_id: 'node-send-welcome',
            event_type: 'opened',
            title: 'Abriu o email?',
          },
          position: { x: 300, y: 360 },
        },
        {
          id: 'node-create-opportunity',
          type: 'CRMOP',
          data: {
            funnel: 'funnel-principal',
            step: 'qualification',
            owner: 'usr-2',
            title: 'Criar Oportunidade no CRM',
          },
          position: { x: 120, y: 520 },
        },
        {
          id: 'node-send-nurture-2',
          type: 'SDEMA',
          data: {
            email_data_id: 'email-2',
            title: 'Enviar Nutrição 02 (Case de Sucesso)',
          },
          position: { x: 480, y: 520 },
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

  saveDb();
}

initDb();

function runWorkflowEngine(workflowId, leadId) {
  const wf = db.workflows.find((w) => w.id === workflowId);
  const lead = db.leads.find((l) => l.id === leadId);
  if (!wf || !lead) return { success: false, message: 'Workflow ou Lead não encontrado' };

  const firstEntry = wf.entrypoints[0];
  if (!firstEntry) return { success: false, message: 'Workflow sem gatilho' };

  const firstNodeId = wf.relations[firstEntry.id]?.['executed'];
  if (!firstNodeId) return { success: false, message: 'Gatilho não conectado' };

  lead.activity_log.unshift({
    id: `act-${Date.now()}`,
    timestamp: new Date().toISOString(),
    action: `Entrou no workflow: ${wf.name}`,
  });

  if (!wf.stats) wf.stats = { total_leads_entered: 0, active_leads: 0, completed_leads: 0 };
  wf.stats.total_leads_entered += 1;

  // Percorre nós
  let currId = firstNodeId;
  let steps = 0;
  const pathTraversed = [];

  while (currId && steps < 15) {
    steps++;
    const node = wf.nodes.find((n) => n.id === currId);
    if (!node) break;

    let branch = 'executed';
    const now = new Date().toISOString();

    if (node.type === 'SDEMA') {
      const em = db.emails.find((e) => e.id === node.data.email_data_id);
      if (em) {
        em.stats.sent++;
        em.stats.delivered++;
      }
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Email enviado: ${em ? em.title : node.data.title || 'Email'}`,
      });
    } else if (node.type === 'WTDEL') {
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Aguardou intervalo configurado (${node.data.days || 0} dias)`,
      });
    } else if (node.type === 'CDEMA') {
      const emailAction = node.data.event_type || 'opened';
      const hasAction = lead.activity_log.some((a) =>
        emailAction === 'clicked'
          ? (a.action.includes('Clicou no link') || a.action.includes('clicou'))
          : (a.action.includes('Abriu o email') || a.action.includes('abriu') || a.action.includes('Abertura'))
      );
      branch = hasAction ? 'true' : 'false';
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Condicional de email (${emailAction === 'clicked' ? 'Clicou' : 'Abriu'}): Ramo ${branch === 'true' ? 'SIM (Verdadeiro)' : 'NÃO (Falso)'}`,
      });
    } else if (node.type === 'CDSEG') {
      const targetTag = node.data.segmentation_list_id || node.data.tag_name;
      const matches = targetTag ? lead.tags.includes(targetTag) : ((lead.lead_scoring?.score || 0) >= 50);
      branch = matches ? 'true' : 'false';
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Condicional de segmentação/tag (${targetTag || 'Score >= 50'}): Ramo ${branch === 'true' ? 'SIM' : 'NÃO'}`,
      });
    } else if (node.type === 'CRMOP') {
      const deal = {
        id: `deal-${Date.now()}`,
        title: `Negociação - ${lead.company || lead.name}`,
        lead_id: lead.id,
        lead_name: lead.name,
        lead_email: lead.email,
        funnel_id: node.data.funnel || 'funnel-principal',
        stage_id: node.data.step || 'qualification',
        value: Number(node.data.value) || 12000,
        owner_id: node.data.owner || 'usr-2',
        owner_name: 'Consultor de Vendas',
        status: 'open',
        created_at: now,
        updated_at: now,
      };
      db.deals.unshift(deal);
      lead.lifecycle_stage = 'Oportunidade';
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Criada Negociação no CRM: ${deal.title} (R$ ${deal.value})`,
      });
    } else if (node.type === 'CGLST') {
      const newStage = node.data.lifecycle_stage || 'Qualificado';
      lead.lifecycle_stage = newStage;
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Estágio do lead alterado para: ${newStage}`,
      });
    } else if (node.type === 'SLOWN') {
      const newOwner = node.data.owner_id || 'usr-2';
      lead.owner_id = newOwner;
      lead.owner_name = newOwner === 'usr-2' ? 'Consultor de Vendas' : 'Gestor de Contas';
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Dono do lead alterado para: ${lead.owner_name}`,
      });
    } else if (node.type === 'ADTAG') {
      const tag = node.data.tag_name || 'automacao';
      if (!lead.tags.includes(tag)) lead.tags.push(tag);
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Tag adicionada: ${tag}`,
      });
    } else if (node.type === 'RMTAG') {
      const tag = node.data.tag_name;
      if (tag) {
        lead.tags = lead.tags.filter((t) => t !== tag);
        lead.activity_log.unshift({
          id: `act-${Date.now()}-${steps}`,
          timestamp: now,
          action: `Tag removida: ${tag}`,
        });
      }
    } else if (node.type === 'SDPWH') {
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Webhook disparado para: ${node.data.url || 'https://api.externa.com/webhook'}`,
      });
    } else if (node.type === 'JNPTH') {
      lead.activity_log.unshift({
        id: `act-${Date.now()}-${steps}`,
        timestamp: now,
        action: `Caminhos convergiram no nó de união`,
      });
    }

    pathTraversed.push({ nodeId: currId, branch, type: node.type, title: node.data.title || node.type });
    currId = wf.relations[node.id]?.[branch] || wf.relations[node.id]?.['executed'];
  }

  saveDb();
  return {
    success: true,
    message: `Workflow executado com sucesso para ${lead.name}`,
    lead,
    pathTraversed,
  };
}

const server = http.createServer(async (req, res) => {
  // Configuração CORS universal
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost:4000'}`);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Helper para ler body JSON
  const getBody = () =>
    new Promise((resolve) => {
      let data = '';
      req.on('data', (chunk) => (data += chunk));
      req.on('end', () => {
        try {
          resolve(data ? JSON.parse(data) : {});
        } catch {
          resolve({});
        }
      });
    });

  const sendJson = (statusCode, data) => {
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
  };

  try {
    // Servir bibliotecas vendor locais (React, ReactDOM, Babel, Tailwind)
    if (pathname.startsWith('/vendor/')) {
      const vendorFile = path.join(__dirname, '../../vendor', pathname.replace('/vendor/', ''));
      if (fs.existsSync(vendorFile)) {
        res.writeHead(200, {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Cache-Control': 'public, max-age=86400'
        });
        const stream = fs.createReadStream(vendorFile);
        return stream.pipe(res);
      }
    }

    // 1. Health
    if (pathname === '/health') {
      return sendJson(200, {
        status: 'online',
        service: 'CRM Workflow Engine & Marketing API',
        actionsLoaded: Object.keys(actionDefinitions).length,
        version: '1.0.0',
      });
    }

    // 2. Identity & Account (Espelhadas do RD Station)
    if (pathname === '/me') {
      return sendJson(200, {
        id: 'usr-1',
        name: 'Administrador da Plataforma',
        email: 'admin@suaempresa.com.br',
        roles: ['admin', 'marketing', 'sales'],
        account: {
          id: 'acc-enterprise-01',
          name: 'Minha Empresa Marketing & CRM',
        },
      });
    }

    if (pathname === '/web_api/v1/account_management/platform_accounts') {
      return sendJson(200, {
        platform_account_id: '168607844604561158',
        platform_account_name: 'Minha Empresa Marketing & CRM',
        subscriptions: {
          rdsm: { platform_service_code: 'rdsm', platform_service_name: 'Marketing Automation PRO' },
          rdsc: { platform_service_code: 'rdsc', platform_service_name: 'CRM de Vendas Integrado' },
        },
      });
    }

    // 3. Catálogo de Ações (46 Blocos)
    if (pathname === '/workflow-automation/api/actions' || pathname === '/api/workflow-automation/actions') {
      return sendJson(200, Object.values(actionDefinitions));
    }

    // 4. Workflows
    if (pathname === '/web_api/v1/automation/workflows/new' || pathname === '/api/workflows/new-template') {
      return sendJson(200, {
        id: crypto.randomUUID(),
        name: 'Novo Fluxo de Automação',
        created_at: null,
        entrypoints: [],
        nodes: [],
        relations: {},
        configurations: {
          priority: '5',
          status: 'disabled',
          workflow_type: 'LeadNurturing::Workflows::ConcurrentWorkflow',
        },
        legacy_workflow_id: null,
      });
    }

    if (pathname === '/api/workflows' && method === 'GET') {
      return sendJson(200, db.workflows);
    }

    if (pathname === '/api/workflows' && method === 'POST') {
      const body = await getBody();
      const now = new Date().toISOString();
      const newWf = {
        id: body.id || crypto.randomUUID(),
        name: body.name || 'Fluxo sem título',
        created_at: now,
        updated_at: now,
        entrypoints: body.entrypoints || [],
        nodes: body.nodes || [],
        relations: body.relations || {},
        configurations: body.configurations || {
          priority: '5',
          status: 'disabled',
          workflow_type: 'LeadNurturing::Workflows::ConcurrentWorkflow',
        },
        stats: { total_leads_entered: 0, active_leads: 0, completed_leads: 0 },
      };
      db.workflows.unshift(newWf);
      saveDb();
      return sendJson(201, newWf);
    }

    if (pathname.startsWith('/api/workflows/') && pathname.endsWith('/execute-test') && method === 'POST') {
      const parts = pathname.split('/');
      const wfId = parts[3];
      const body = await getBody();
      const resExec = runWorkflowEngine(wfId, body.lead_id);
      return sendJson(resExec.success ? 200 : 400, resExec);
    }

    if (pathname.startsWith('/api/workflows/') && method === 'GET') {
      const id = pathname.replace('/api/workflows/', '');
      const wf = db.workflows.find((w) => w.id === id);
      if (!wf) return sendJson(404, { error: 'Workflow não encontrado' });
      return sendJson(200, wf);
    }

    if (pathname.startsWith('/api/workflows/') && method === 'PUT') {
      const id = pathname.replace('/api/workflows/', '');
      const idx = db.workflows.findIndex((w) => w.id === id);
      if (idx === -1) return sendJson(404, { error: 'Workflow não encontrado' });
      const body = await getBody();
      db.workflows[idx] = { ...db.workflows[idx], ...body, id, updated_at: new Date().toISOString() };
      saveDb();
      return sendJson(200, db.workflows[idx]);
    }

    if (pathname.startsWith('/api/workflows/') && method === 'DELETE') {
      const id = pathname.replace('/api/workflows/', '');
      db.workflows = db.workflows.filter((w) => w.id !== id);
      saveDb();
      return sendJson(200, { success: true });
    }

    // 5. Leads / Contatos
    if (pathname === '/api/leads/export/csv' && method === 'GET') {
      const header = 'Nome,Email,Empresa,Cargo,Telefone,Estágio,Perfil,Score,Tags,Data Cadastro\n';
      const rows = db.leads.map((l) => {
        const tags = (l.tags || []).join(';');
        const profile = l.lead_scoring?.profile || 'B';
        const score = l.lead_scoring?.score ?? 50;
        return `"${l.name}","${l.email}","${l.company || ''}","${l.job_title || ''}","${l.phone || ''}","${l.lifecycle_stage}","${profile}","${score}","${tags}","${l.created_at}"`;
      }).join('\n');
      res.writeHead(200, {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="leads_export.csv"',
      });
      return res.end('\uFEFF' + header + rows);
    }

    // Ingestão Pública de Leads via Formulários / Landing Pages
    if (pathname === '/api/conversions' && method === 'POST') {
      const body = await getBody();
      const now = new Date().toISOString();
      const email = (body.email || '').trim().toLowerCase();
      if (!email) {
        return sendJson(400, { error: 'O campo email é obrigatório para conversão' });
      }

      let lead = db.leads.find((l) => l.email.toLowerCase() === email);
      const identifier = body.conversion_identifier || body.form_name || 'Formulário do Site';

      if (lead) {
        // Atualiza dados e incrementa score
        if (body.name) lead.name = body.name;
        if (body.company) lead.company = body.company;
        if (body.phone) lead.phone = body.phone;
        if (body.job_title) lead.job_title = body.job_title;
        lead.updated_at = now;
        if (!lead.lead_scoring) lead.lead_scoring = { profile: 'B', score: 50 };
        lead.lead_scoring.score = Math.min(100, lead.lead_scoring.score + 20);

        lead.activity_log.unshift({
          id: `act-${Date.now()}`,
          timestamp: now,
          action: `Nova conversão no evento: ${identifier} (+20 pts de interesse)`,
          details: body,
        });
      } else {
        // Cria novo lead
        lead = {
          id: crypto.randomUUID(),
          email,
          name: body.name || email.split('@')[0],
          company: body.company || '',
          job_title: body.job_title || '',
          phone: body.phone || '',
          lifecycle_stage: 'Lead',
          tags: ['inbound-conversao', ...(body.tags || [])],
          lead_scoring: { profile: 'B', score: 35 },
          custom_fields: {
            website: body.website || '',
            city: body.city || '',
            state: body.state || '',
            utm_source: body.utm_source || 'direto',
            utm_medium: body.utm_medium || 'site',
            utm_campaign: body.utm_campaign || identifier,
          },
          owner_id: 'usr-1',
          owner_name: 'Gestor de Contas',
          legal_base: 'Consentimento Explícito (LGPD)',
          activity_log: [
            { id: `act-${Date.now()}`, timestamp: now, action: `Converteu pela 1ª vez: ${identifier}`, details: body },
          ],
          created_at: now,
          updated_at: now,
        };
        db.leads.unshift(lead);
      }

      // Procura workflows com gatilho FORM_CONVERSION e engatilha automaticamente!
      const activeWorkflows = db.workflows.filter((w) => w.configurations?.status === 'active');
      let triggeredWfName = null;
      for (const wf of activeWorkflows) {
        const hasFormTrigger = wf.entrypoints?.some((ep) => ep.type === 'FORM_CONVERSION');
        if (hasFormTrigger) {
          runWorkflowEngine(wf.id, lead.id);
          triggeredWfName = wf.name;
          break;
        }
      }

      saveDb();
      return sendJson(201, {
        success: true,
        message: `Conversão registrada com sucesso!`,
        lead,
        workflowTriggered: triggeredWfName,
      });
    }

    if (pathname === '/api/leads' && method === 'GET') {
      const stage = parsedUrl.searchParams.get('stage');
      const search = parsedUrl.searchParams.get('search');
      let results = [...db.leads];
      if (stage && stage !== 'ALL') {
        results = results.filter((l) => l.lifecycle_stage === stage);
      }
      if (search) {
        const s = search.toLowerCase();
        results = results.filter((l) =>
          l.name.toLowerCase().includes(s) ||
          l.email.toLowerCase().includes(s) ||
          (l.company && l.company.toLowerCase().includes(s))
        );
      }
      return sendJson(200, results);
    }

    if (pathname === '/api/leads' && method === 'POST') {
      const body = await getBody();
      const now = new Date().toISOString();
      const newLead = {
        id: crypto.randomUUID(),
        email: body.email,
        name: body.name,
        company: body.company || '',
        job_title: body.job_title || '',
        phone: body.phone || '',
        lifecycle_stage: body.lifecycle_stage || 'Lead',
        tags: body.tags || [],
        lead_scoring: body.lead_scoring || { profile: 'B', score: 40 },
        custom_fields: body.custom_fields || {},
        owner_id: body.owner_id || 'usr-1',
        owner_name: body.owner_name || 'Gestor de Contas',
        legal_base: body.legal_base || 'Consentimento Explícito (LGPD)',
        activity_log: [{ id: `act-${Date.now()}`, timestamp: now, action: 'Lead cadastrado' }],
        created_at: now,
        updated_at: now,
      };
      db.leads.unshift(newLead);
      saveDb();
      return sendJson(201, newLead);
    }

    if (pathname.startsWith('/api/leads/') && pathname.endsWith('/notes') && method === 'POST') {
      const id = pathname.split('/')[3];
      const lead = db.leads.find((l) => l.id === id);
      if (!lead) return sendJson(404, { error: 'Lead não encontrado' });
      const body = await getBody();
      lead.activity_log.unshift({
        id: `act-${Date.now()}`,
        timestamp: new Date().toISOString(),
        action: `Nota de atendimento: ${body.note}`,
        details: { author: body.author || 'Vendedor' },
      });
      saveDb();
      return sendJson(200, { success: true, lead });
    }

    if (pathname.startsWith('/api/leads/') && method === 'PUT') {
      const id = pathname.replace('/api/leads/', '');
      const idx = db.leads.findIndex((l) => l.id === id);
      if (idx === -1) return sendJson(404, { error: 'Lead não encontrado' });
      const body = await getBody();
      db.leads[idx] = { ...db.leads[idx], ...body, id, updated_at: new Date().toISOString() };
      saveDb();
      return sendJson(200, db.leads[idx]);
    }

    // 6. Emails / Campanhas & Tracking
    // Tracking Pixel de Abertura (Retorna GIF 1x1 transparente)
    if (pathname.startsWith('/api/track/open/')) {
      const parts = pathname.replace('/api/track/open/', '').split('/');
      const leadId = parts[0];
      const emailId = parts[1];

      const lead = db.leads.find((l) => l.id === leadId);
      const email = db.emails.find((e) => e.id === emailId);

      if (lead && email) {
        email.stats.opened = (email.stats.opened || 0) + 1;
        if (!lead.lead_scoring) lead.lead_scoring = { profile: 'B', score: 50 };
        lead.lead_scoring.score = Math.min(100, lead.lead_scoring.score + 15);

        lead.activity_log.unshift({
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: `Abriu o email: "${email.title}" (+15 pts de interesse)`,
          details: { emailId, campaign: email.title },
        });
        saveDb();
      }

      res.writeHead(200, {
        'Content-Type': 'image/gif',
        'Content-Length': TRANSPARENT_GIF_PIXEL.length,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      });
      return res.end(TRANSPARENT_GIF_PIXEL);
    }

    // Tracking de Cliques em Links
    if (pathname.startsWith('/api/track/click/')) {
      const parts = pathname.replace('/api/track/click/', '').split('/');
      const leadId = parts[0];
      const emailId = parts[1];
      const targetUrl = parsedUrl.searchParams.get('url') || 'https://suaempresa.com.br';

      const lead = db.leads.find((l) => l.id === leadId);
      const email = db.emails.find((e) => e.id === emailId);

      if (lead && email) {
        email.stats.clicked = (email.stats.clicked || 0) + 1;
        if (!lead.lead_scoring) lead.lead_scoring = { profile: 'B', score: 50 };
        lead.lead_scoring.score = Math.min(100, lead.lead_scoring.score + 25);

        lead.activity_log.unshift({
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: `Clicou no link: "${targetUrl}" do email: "${email.title}" (+25 pts de interesse)`,
          details: { targetUrl, emailId },
        });
        saveDb();
      }

      res.writeHead(302, { Location: targetUrl });
      return res.end();
    }

    // Preview Renderizado com Substituição Dinâmica de Variáveis
    if (pathname.startsWith('/api/emails/') && pathname.endsWith('/render-preview') && method === 'POST') {
      const id = pathname.split('/')[3];
      const body = await getBody();
      const email = db.emails.find((e) => e.id === id);
      if (!email) return sendJson(404, { error: 'Template de email não encontrado' });

      const lead = db.leads.find((l) => l.id === body.lead_id) || db.leads[0];
      const rendered = renderEmailTemplate(email.body_html, email.subject, lead, email.id);

      return sendJson(200, {
        lead_used: lead ? { id: lead.id, name: lead.name, company: lead.company } : null,
        rendered_subject: rendered.subject,
        rendered_html: rendered.html,
      });
    }

    // Disparo em Lote para a Base (Broadcast)
    if (pathname.startsWith('/api/emails/') && pathname.endsWith('/broadcast') && method === 'POST') {
      const id = pathname.split('/')[3];
      const body = await getBody();
      const email = db.emails.find((e) => e.id === id);
      if (!email) return sendJson(404, { error: 'Template não encontrado' });

      let targetLeads = [...db.leads];
      if (body.stage) targetLeads = targetLeads.filter((l) => l.lifecycle_stage === body.stage);
      if (body.tag) targetLeads = targetLeads.filter((l) => l.tags.includes(body.tag));

      const now = new Date().toISOString();
      for (const lead of targetLeads) {
        email.stats.sent = (email.stats.sent || 0) + 1;
        email.stats.delivered = (email.stats.delivered || 0) + 1;
        lead.activity_log.unshift({
          id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          timestamp: now,
          action: `Email enviado via Broadcast: "${email.title}"`,
          details: { emailId: email.id },
        });
      }
      saveDb();

      return sendJson(200, {
        success: true,
        message: `Disparo em lote concluído para ${targetLeads.length} leads!`,
        sentCount: targetLeads.length,
        email,
      });
    }

    if (pathname === '/api/emails' && method === 'GET') {
      return sendJson(200, db.emails);
    }

    if (pathname === '/api/emails' && method === 'POST') {
      const body = await getBody();
      const now = new Date().toISOString();
      const newEmail = {
        id: crypto.randomUUID(),
        title: body.title || 'Campanha sem título',
        subject: body.subject || '',
        body_html: body.body_html || '<p>Olá!</p>',
        from_name: body.from_name || 'Equipe',
        from_email: body.from_email || 'contato@suaempresa.com.br',
        stats: { sent: 0, delivered: 0, opened: 0, clicked: 0 },
        created_at: now,
        updated_at: now,
      };
      db.emails.unshift(newEmail);
      saveDb();
      return sendJson(201, newEmail);
    }

    if (pathname.startsWith('/api/emails/') && pathname.endsWith('/send-test') && method === 'POST') {
      const id = pathname.split('/')[3];
      const body = await getBody();
      const em = db.emails.find((e) => e.id === id);
      if (em) {
        em.stats.sent++;
        em.stats.delivered++;
        saveDb();
      }
      return sendJson(200, { success: true, message: `Email enviado para ${body.to_email || 'destinatário de teste'}` });
    }

    // 7. CRM / Deals / Pipeline
    if (pathname === '/api/funnels' && method === 'GET') {
      return sendJson(200, [
        {
          id: 'funnel-inbound',
          name: 'Vendas Inbound (Marketing Leads)',
          stages: [
            { id: 'prospecting', title: 'Prospecção', prob: 10 },
            { id: 'qualification', title: 'Qualificação', prob: 30 },
            { id: 'proposal', title: 'Proposta Comercial', prob: 60 },
            { id: 'negotiation', title: 'Negociação', prob: 80 },
            { id: 'won', title: 'Fechado / Ganho', prob: 100 },
          ],
        },
        {
          id: 'funnel-outbound',
          name: 'Prospecção Ativa (Outbound B2B)',
          stages: [
            { id: 'mapping', title: 'Mapeamento de Contas', prob: 10 },
            { id: 'contact', title: 'Contato Inicial', prob: 25 },
            { id: 'demo', title: 'Demonstração Agendada', prob: 50 },
            { id: 'negotiation', title: 'Negociação', prob: 80 },
            { id: 'won', title: 'Fechado / Ganho', prob: 100 },
          ],
        },
      ]);
    }

    if (pathname === '/api/deals' && method === 'GET') {
      const funnelId = parsedUrl.searchParams.get('funnel_id');
      let results = [...db.deals];
      if (funnelId) {
        results = results.filter((d) => d.funnel_id === funnelId);
      }
      return sendJson(200, results);
    }

    if (pathname === '/api/deals' && method === 'POST') {
      const body = await getBody();
      const now = new Date().toISOString();
      const newDeal = {
        id: crypto.randomUUID(),
        title: body.title || 'Nova Negociação',
        lead_id: body.lead_id || '',
        lead_name: body.lead_name || 'Lead sem nome',
        lead_email: body.lead_email || '',
        funnel_id: body.funnel_id || 'funnel-inbound',
        stage_id: body.stage_id || 'prospecting',
        value: Number(body.value) || 0,
        probability: Number(body.probability) || 20,
        expected_close_date: body.expected_close_date || '',
        tasks: body.tasks || [],
        notes: body.notes || [],
        owner_id: body.owner_id || 'usr-2',
        owner_name: body.owner_name || 'Consultor de Vendas',
        status: body.status || 'open',
        created_at: now,
        updated_at: now,
      };
      db.deals.unshift(newDeal);
      saveDb();
      return sendJson(201, newDeal);
    }

    if (pathname.startsWith('/api/deals/') && pathname.endsWith('/win') && method === 'POST') {
      const id = pathname.split('/')[3];
      const deal = db.deals.find((d) => d.id === id);
      if (!deal) return sendJson(404, { error: 'Negociação não encontrada' });

      deal.status = 'won';
      deal.stage_id = 'won';
      deal.updated_at = new Date().toISOString();

      // Dispara efeito de fechamento de venda no Lead (MKSAL)
      const lead = db.leads.find((l) => l.id === deal.lead_id);
      if (lead) {
        lead.lifecycle_stage = 'Cliente';
        if (!lead.lead_scoring) lead.lead_scoring = { profile: 'A', score: 90 };
        lead.lead_scoring.score = 100;
        lead.activity_log.unshift({
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: `🏆 VENDA GANHA: Negociação "${deal.title}" fechada no valor de R$ ${deal.value.toLocaleString('pt-BR')}! Lead promovido a Cliente.`,
        });
      }
      saveDb();
      return sendJson(200, { success: true, deal, lead });
    }

    if (pathname.startsWith('/api/deals/') && pathname.endsWith('/lose') && method === 'POST') {
      const id = pathname.split('/')[3];
      const body = await getBody();
      const deal = db.deals.find((d) => d.id === id);
      if (!deal) return sendJson(404, { error: 'Negociação não encontrada' });

      deal.status = 'lost';
      deal.stage_id = 'lost';
      deal.loss_reason = body.loss_reason || 'Outros motivos';
      deal.updated_at = new Date().toISOString();

      const lead = db.leads.find((l) => l.id === deal.lead_id);
      if (lead) {
        lead.activity_log.unshift({
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: `Negociação perdida ("${deal.title}"). Motivo: ${deal.loss_reason}`,
        });
      }
      saveDb();
      return sendJson(200, { success: true, deal });
    }

    if (pathname.startsWith('/api/deals/') && pathname.endsWith('/tasks') && method === 'POST') {
      const id = pathname.split('/')[3];
      const body = await getBody();
      const deal = db.deals.find((d) => d.id === id);
      if (!deal) return sendJson(404, { error: 'Negociação não encontrada' });

      if (!deal.tasks) deal.tasks = [];
      const newTask = {
        id: crypto.randomUUID(),
        title: body.title || 'Tarefa de Vendas',
        type: body.type || 'call',
        due_date: body.due_date || new Date().toISOString(),
        completed: false,
      };
      deal.tasks.unshift(newTask);
      saveDb();
      return sendJson(201, { success: true, task: newTask, deal });
    }

    if (pathname.startsWith('/api/deals/') && method === 'PUT') {
      const id = pathname.replace('/api/deals/', '');
      const idx = db.deals.findIndex((d) => d.id === id);
      if (idx === -1) return sendJson(404, { error: 'Oportunidade não encontrada' });
      const body = await getBody();
      db.deals[idx] = { ...db.deals[idx], ...body, id, updated_at: new Date().toISOString() };
      saveDb();
      return sendJson(200, db.deals[idx]);
    }

    // 8. Analytics & Dashboard Executivo Consolidado
    if (pathname === '/api/analytics' && method === 'GET') {
      const totalLeads = db.leads.length;
      const totalWorkflows = db.workflows.length;
      const activeWorkflows = db.workflows.filter((w) => w.configurations?.status === 'active').length;
      const totalDeals = db.deals.length;

      const openDeals = db.deals.filter((d) => d.status !== 'lost');
      const totalOpenValue = openDeals.filter((d) => d.status === 'open').reduce((a, b) => a + (b.value || 0), 0);
      const wonDeals = db.deals.filter((d) => d.status === 'won');
      const wonDealsValue = wonDeals.reduce((a, b) => a + (b.value || 0), 0);
      const avgDealTicket = wonDeals.length > 0 ? Math.round(wonDealsValue / wonDeals.length) : (totalOpenValue > 0 ? Math.round(totalOpenValue / openDeals.length) : 0);

      const stageProbs = { prospecting: 0.1, qualification: 0.3, proposal: 0.6, negotiation: 0.8, won: 1.0 };
      const weightedForecast = Math.round(
        openDeals.reduce((acc, d) => acc + (d.value || 0) * (stageProbs[d.stage_id] || 0.2), 0)
      );

      const sent = db.emails.reduce((a, b) => a + (b.stats?.sent || 0), 0);
      const opened = db.emails.reduce((a, b) => a + (b.stats?.opened || 0), 0);
      const clicked = db.emails.reduce((a, b) => a + (b.stats?.clicked || 0), 0);

      const totalOpportunities = db.leads.filter((l) => l.lifecycle_stage === 'Oportunidade' || db.deals.some((d) => d.lead_id === l.id)).length;
      const totalCustomers = db.leads.filter((l) => l.lifecycle_stage === 'Cliente' || db.deals.some((d) => d.lead_id === l.id && d.status === 'won')).length;
      const estimatedVisitors = Math.max(1200, totalLeads * 14);

      // Consolida feed de atividades mais recentes em toda a base
      const allActivities = [];
      for (const lead of db.leads) {
        for (const act of lead.activity_log || []) {
          allActivities.push({
            id: act.id,
            timestamp: act.timestamp,
            action: act.action,
            leadName: lead.name,
            leadEmail: lead.email,
          });
        }
      }
      allActivities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      // Campanhas ordenadas por desempenho
      const topCampaigns = db.emails.map((e) => {
        const opRate = e.stats.sent > 0 ? ((e.stats.opened / e.stats.sent) * 100).toFixed(1) : '0';
        const clRate = e.stats.sent > 0 ? ((e.stats.clicked / e.stats.sent) * 100).toFixed(1) : '0';
        return {
          id: e.id,
          title: e.title,
          sent: e.stats.sent,
          opened: e.stats.opened,
          clicked: e.stats.clicked,
          openRate: `${opRate}%`,
          clickRate: `${clRate}%`,
        };
      });

      return sendJson(200, {
        totalLeads,
        totalWorkflows,
        activeWorkflows,
        totalDeals,
        totalDealsValue: totalOpenValue,
        wonDealsValue,
        financialForecast: {
          totalOpenValue,
          weightedForecast,
          wonDealsValue,
          avgDealTicket,
        },
        marketingFunnel: {
          visitors: estimatedVisitors,
          leads: totalLeads,
          opportunities: totalOpportunities,
          customers: totalCustomers,
          conversionRates: {
            visitorToLead: `${((totalLeads / estimatedVisitors) * 100).toFixed(1)}%`,
            leadToOpportunity: totalLeads > 0 ? `${((totalOpportunities / totalLeads) * 100).toFixed(1)}%` : '0%',
            opportunityToCustomer: totalOpportunities > 0 ? `${((totalCustomers / totalOpportunities) * 100).toFixed(1)}%` : '0%',
          },
        },
        emailMetrics: {
          sent,
          opened,
          clicked,
          openRate: sent > 0 ? ((opened / sent) * 100).toFixed(1) + '%' : '0%',
          clickRate: sent > 0 ? ((clicked / sent) * 100).toFixed(1) + '%' : '0%',
        },
        pipelineStages: [
          { id: 'prospecting', title: 'Prospecção', count: db.deals.filter((d) => d.stage_id === 'prospecting').length },
          { id: 'qualification', title: 'Qualificação', count: db.deals.filter((d) => d.stage_id === 'qualification').length },
          { id: 'proposal', title: 'Proposta Comercial', count: db.deals.filter((d) => d.stage_id === 'proposal').length },
          { id: 'negotiation', title: 'Negociação', count: db.deals.filter((d) => d.stage_id === 'negotiation').length },
          { id: 'won', title: 'Fechado / Ganho', count: db.deals.filter((d) => d.stage_id === 'won').length },
        ],
        topCampaigns,
        recentActivityFeed: allActivities.slice(0, 8),
      });
    }

    // Servir a aplicação visual standalone para qualquer rota do frontend (SPA fallback)
    if (!pathname.startsWith('/api') && (!path.extname(pathname) || path.extname(pathname) === '.html')) {
      const standalonePath = path.join(__dirname, '../../standalone_crm.html');
      if (fs.existsSync(standalonePath)) {
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache, no-store, must-revalidate'
        });
        const stream = fs.createReadStream(standalonePath);
        return stream.pipe(res);
      }
    }

    // Servir arquivos estáticos do frontend caso existam
    if (fs.existsSync(FRONTEND_DIST)) {
      let filePath = path.join(FRONTEND_DIST, pathname === '/' ? 'index.html' : pathname);
      if (!fs.existsSync(filePath)) {
        filePath = path.join(FRONTEND_DIST, 'index.html');
      }
      const ext = path.extname(filePath).toLowerCase();
      const contentTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.svg': 'image/svg+xml',
      };
      res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' });
      return res.end(fs.readFileSync(filePath));
    }

    // 404
    sendJson(404, { error: 'Rota não encontrada', path: pathname });
  } catch (err) {
    console.error('Erro na requisição:', err);
    sendJson(500, { error: 'Erro interno no servidor', message: String(err) });
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 CRM Backend & Workflow Engine (Native Node.js 24)`);
  console.log(`📍 Interface Visual:  http://localhost:${PORT}`);
  console.log(`📍 Catálogo de Ações: http://localhost:${PORT}/workflow-automation/api/actions`);
  console.log(`📍 Workflows API:     http://localhost:${PORT}/api/workflows`);
  console.log(`📍 Health Check:      http://localhost:${PORT}/health`);
  console.log(`====================================================`);
});
