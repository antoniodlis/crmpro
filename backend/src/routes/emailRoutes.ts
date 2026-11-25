import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../store.js';
import { EmailTemplate } from '../models/types.js';

const router = Router();

// Lista todos os templates / campanhas de email
router.get('/', (req: Request, res: Response) => {
  res.json(db.emails);
});

// Detalhes do email
router.get('/:id', (req: Request, res: Response) => {
  const email = db.emails.find((e) => e.id === req.params.id);
  if (!email) return res.status(404).json({ error: 'Template de email não encontrado' });
  res.json(email);
});

// Criar novo template
router.post('/', (req: Request, res: Response) => {
  const body = req.body;
  const now = new Date().toISOString();

  const newEmail: EmailTemplate = {
    id: body.id || uuidv4(),
    title: body.title || 'Campanha de Email sem título',
    subject: body.subject || '',
    body_html: body.body_html || '<p>Olá!</p>',
    from_name: body.from_name || 'Equipe',
    from_email: body.from_email || 'contato@suaempresa.com.br',
    stats: {
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
    },
    created_at: now,
    updated_at: now,
  };

  db.emails.unshift(newEmail);
  db.save();
  res.status(201).json(newEmail);
});

// Atualizar template
router.put('/:id', (req: Request, res: Response) => {
  const idx = db.emails.findIndex((e) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Template não encontrado' });

  const existing = db.emails[idx];
  const updated: EmailTemplate = {
    ...existing,
    ...req.body,
    id: existing.id,
    updated_at: new Date().toISOString(),
  };

  db.emails[idx] = updated;
  db.save();
  res.json(updated);
});

// Disparo de teste
router.post('/:id/send-test', (req: Request, res: Response) => {
  const { to_email } = req.body;
  const email = db.emails.find((e) => e.id === req.params.id);
  if (!email) return res.status(404).json({ error: 'Template não encontrado' });

  email.stats.sent += 1;
  email.stats.delivered += 1;
  db.save();

  res.json({
    success: true,
    message: `Email de teste enviado com sucesso para ${to_email}`,
    email,
  });
});

export default router;
