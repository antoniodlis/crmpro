import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../store.js';
import { Deal } from '../models/types.js';

const router = Router();

// Lista todas as oportunidades (deals)
router.get('/deals', (req: Request, res: Response) => {
  res.json(db.deals);
});

// Criar nova oportunidade
router.post('/deals', (req: Request, res: Response) => {
  const body = req.body;
  const now = new Date().toISOString();

  const newDeal: Deal = {
    id: uuidv4(),
    title: body.title || 'Nova Negociação',
    lead_id: body.lead_id || '',
    lead_name: body.lead_name || 'Lead sem nome',
    lead_email: body.lead_email || '',
    funnel_id: body.funnel_id || 'funnel-principal',
    stage_id: body.stage_id || 'prospecting',
    value: Number(body.value) || 0,
    owner_id: body.owner_id || 'usr-1',
    owner_name: body.owner_name || 'Gestor de Contas',
    status: body.status || 'open',
    created_at: now,
    updated_at: now,
  };

  db.deals.unshift(newDeal);
  db.save();
  res.status(201).json(newDeal);
});

// Atualizar oportunidade (ex: arrastar de coluna no funil)
router.put('/deals/:id', (req: Request, res: Response) => {
  const idx = db.deals.findIndex((d) => d.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Oportunidade não encontrada' });

  const existing = db.deals[idx];
  const updated: Deal = {
    ...existing,
    ...req.body,
    id: existing.id,
    updated_at: new Date().toISOString(),
  };

  db.deals[idx] = updated;
  db.save();
  res.json(updated);
});

// Métricas e Analytics do Dashboard
router.get('/analytics', (req: Request, res: Response) => {
  const totalLeads = db.leads.length;
  const totalWorkflows = db.workflows.length;
  const activeWorkflows = db.workflows.filter((w) => w.configurations.status === 'active').length;
  const totalDeals = db.deals.length;
  const totalDealsValue = db.deals.reduce((acc, d) => acc + (d.value || 0), 0);
  const wonDealsValue = db.deals.filter((d) => d.status === 'won').reduce((acc, d) => acc + (d.value || 0), 0);

  const totalEmailsSent = db.emails.reduce((acc, e) => acc + (e.stats.sent || 0), 0);
  const totalEmailsOpened = db.emails.reduce((acc, e) => acc + (e.stats.opened || 0), 0);
  const totalEmailsClicked = db.emails.reduce((acc, e) => acc + (e.stats.clicked || 0), 0);

  const openRate = totalEmailsSent > 0 ? ((totalEmailsOpened / totalEmailsSent) * 100).toFixed(1) : '0';
  const clickRate = totalEmailsSent > 0 ? ((totalEmailsClicked / totalEmailsSent) * 100).toFixed(1) : '0';

  res.json({
    totalLeads,
    totalWorkflows,
    activeWorkflows,
    totalDeals,
    totalDealsValue,
    wonDealsValue,
    emailMetrics: {
      sent: totalEmailsSent,
      opened: totalEmailsOpened,
      clicked: totalEmailsClicked,
      openRate: `${openRate}%`,
      clickRate: `${clickRate}%`,
    },
    pipelineStages: [
      { id: 'prospecting', title: 'Prospecção', count: db.deals.filter((d) => d.stage_id === 'prospecting').length },
      { id: 'qualification', title: 'Qualificação', count: db.deals.filter((d) => d.stage_id === 'qualification').length },
      { id: 'proposal', title: 'Proposta Comercial', count: db.deals.filter((d) => d.stage_id === 'proposal').length },
      { id: 'negotiation', title: 'Negociação', count: db.deals.filter((d) => d.stage_id === 'negotiation').length },
      { id: 'won', title: 'Fechado / Ganho', count: db.deals.filter((d) => d.stage_id === 'won').length },
    ],
  });
});

export default router;
