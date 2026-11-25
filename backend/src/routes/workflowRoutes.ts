import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../store.js';
import { Workflow } from '../models/types.js';
import { WorkflowEngine } from '../engine/workflowEngine.js';

const router = Router();

// Lista todos os workflows
router.get('/', (req: Request, res: Response) => {
  res.json(db.workflows);
});

// Template para novo workflow (Rota espelhada da engenharia reversa)
router.get('/new-template', (req: Request, res: Response) => {
  const newTemplate = {
    id: uuidv4(),
    created_at: null,
    name: 'Novo Fluxo de Automação',
    entrypoints: [],
    nodes: [],
    relations: {},
    configurations: {
      priority: '5',
      status: 'disabled',
      workflow_type: 'LeadNurturing::Workflows::ConcurrentWorkflow',
    },
    legacy_workflow_id: null,
  };
  res.json(newTemplate);
});

// Catálogo de ações disponíveis (Rota espelhada de /workflow-automation/api/actions)
router.get('/actions', (req: Request, res: Response) => {
  const actionsList = Object.values(db.actionDefinitions);
  res.json(actionsList);
});

// Detalhes de um workflow
router.get('/:id', (req: Request, res: Response) => {
  const wf = db.workflows.find((w) => w.id === req.params.id);
  if (!wf) return res.status(404).json({ error: 'Workflow não encontrado' });
  res.json(wf);
});

// Criação de workflow
router.post('/', (req: Request, res: Response) => {
  const body = req.body;
  const now = new Date().toISOString();
  const newWf: Workflow = {
    id: body.id || uuidv4(),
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
    stats: {
      total_leads_entered: 0,
      active_leads: 0,
      completed_leads: 0,
    },
  };

  db.workflows.push(newWf);
  db.save();
  res.status(201).json(newWf);
});

// Atualização de workflow
router.put('/:id', (req: Request, res: Response) => {
  const idx = db.workflows.findIndex((w) => w.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Workflow não encontrado' });

  const existing = db.workflows[idx];
  const updated: Workflow = {
    ...existing,
    ...req.body,
    id: existing.id,
    updated_at: new Date().toISOString(),
  };

  db.workflows[idx] = updated;
  db.save();
  res.json(updated);
});

// Exclusão de workflow
router.delete('/:id', (req: Request, res: Response) => {
  const idx = db.workflows.findIndex((w) => w.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Workflow não encontrado' });

  const removed = db.workflows.splice(idx, 1);
  db.save();
  res.json({ message: 'Workflow excluído com sucesso', workflow: removed[0] });
});

// Execução de teste do workflow para um Lead
router.post('/:id/execute-test', (req: Request, res: Response) => {
  const { lead_id } = req.body;
  if (!lead_id) return res.status(400).json({ error: 'lead_id é obrigatório' });

  const result = WorkflowEngine.startWorkflowForLead(req.params.id, lead_id);
  if (!result.success) {
    return res.status(400).json(result);
  }
  res.json(result);
});

export default router;
