import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../store.js';
import { Lead } from '../models/types.js';

const router = Router();

// Lista todos os leads
router.get('/', (req: Request, res: Response) => {
  const { stage, tag, search } = req.query;
  let results = [...db.leads];

  if (stage) {
    results = results.filter((l) => l.lifecycle_stage === stage);
  }
  if (tag) {
    results = results.filter((l) => l.tags.includes(String(tag)));
  }
  if (search) {
    const s = String(search).toLowerCase();
    results = results.filter(
      (l) =>
        l.name.toLowerCase().includes(s) ||
        l.email.toLowerCase().includes(s) ||
        (l.company && l.company.toLowerCase().includes(s))
    );
  }

  res.json(results);
});

// Detalhes de um lead
router.get('/:id', (req: Request, res: Response) => {
  const lead = db.leads.find((l) => l.id === req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead não encontrado' });
  res.json(lead);
});

// Criação de lead
router.post('/', (req: Request, res: Response) => {
  const body = req.body;
  const now = new Date().toISOString();

  if (!body.email || !body.name) {
    return res.status(400).json({ error: 'Email e Nome são obrigatórios' });
  }

  const newLead: Lead = {
    id: uuidv4(),
    email: body.email,
    name: body.name,
    company: body.company || '',
    job_title: body.job_title || '',
    phone: body.phone || '',
    lifecycle_stage: body.lifecycle_stage || 'Lead',
    tags: body.tags || [],
    owner_id: body.owner_id || 'usr-1',
    owner_name: body.owner_name || 'Gestor de Contas',
    legal_base: body.legal_base || 'Consentimento Explícito (LGPD)',
    activity_log: [
      {
        id: `act-${Date.now()}`,
        timestamp: now,
        action: 'Lead criado no sistema',
      },
    ],
    created_at: now,
    updated_at: now,
  };

  db.leads.unshift(newLead);
  db.save();
  res.status(201).json(newLead);
});

// Atualização de lead
router.put('/:id', (req: Request, res: Response) => {
  const idx = db.leads.findIndex((l) => l.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Lead não encontrado' });

  const existing = db.leads[idx];
  const updated: Lead = {
    ...existing,
    ...req.body,
    id: existing.id,
    updated_at: new Date().toISOString(),
  };

  db.leads[idx] = updated;
  db.save();
  res.json(updated);
});

// Adicionar tags
router.post('/:id/tags', (req: Request, res: Response) => {
  const { tag } = req.body;
  const lead = db.leads.find((l) => l.id === req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead não encontrado' });

  if (tag && !lead.tags.includes(tag)) {
    lead.tags.push(tag);
    lead.activity_log.unshift({
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: `Tag adicionada: ${tag}`,
    });
    db.save();
  }

  res.json(lead);
});

export default router;
