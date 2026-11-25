import { db } from '../store.js';
import { Workflow, Lead, WorkflowNode } from '../models/types.js';

export class WorkflowEngine {
  /**
   * Enfileira ou inicia a execução de um lead em um workflow
   */
  public static startWorkflowForLead(workflowId: string, leadId: string): { success: boolean; message: string; lead?: Lead } {
    const wf = db.workflows.find((w) => w.id === workflowId);
    const lead = db.leads.find((l) => l.id === leadId);

    if (!wf) return { success: false, message: 'Workflow não encontrado' };
    if (!lead) return { success: false, message: 'Lead não encontrado' };
    if (wf.configurations.status !== 'active') {
      return { success: false, message: 'Workflow está desativado' };
    }

    if (wf.entrypoints.length === 0) {
      return { success: false, message: 'Workflow não possui gatilhos de entrada' };
    }

    const firstEntrypoint = wf.entrypoints[0];
    const firstNodeId = wf.relations[firstEntrypoint.id]?.['executed'];

    if (!firstNodeId) {
      return { success: false, message: 'Gatilho de entrada não está conectado a nenhum nó de ação' };
    }

    lead.activity_log.unshift({
      id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
      action: `Entrou no workflow: ${wf.name}`,
    });

    if (!wf.stats) {
      wf.stats = { total_leads_entered: 0, active_leads: 0, completed_leads: 0 };
    }
    wf.stats.total_leads_entered += 1;
    wf.stats.active_leads += 1;

    // Executa o primeiro nó
    this.executeNode(wf, lead, firstNodeId);

    db.save();
    return { success: true, message: 'Lead entrou no workflow com sucesso', lead };
  }

  /**
   * Executa um nó específico do fluxo e calcula o próximo passo
   */
  private static executeNode(wf: Workflow, lead: Lead, nodeId: string) {
    const node = wf.nodes.find((n) => n.id === nodeId);
    if (!node) return;

    let branchResult: 'executed' | 'true' | 'false' = 'executed';
    const now = new Date().toISOString();

    switch (node.type) {
      case 'SDEMA': {
        // Enviar Email
        const emailTemplate = db.emails.find((e) => e.id === node.data.email_data_id);
        const emailTitle = emailTemplate ? emailTemplate.title : node.data.title || 'Email Automatizado';
        if (emailTemplate) {
          emailTemplate.stats.sent += 1;
          emailTemplate.stats.delivered += 1;
        }
        lead.activity_log.unshift({
          id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          timestamp: now,
          action: `Email enviado: ${emailTitle}`,
          details: { emailId: node.data.email_data_id },
        });
        branchResult = 'executed';
        break;
      }

      case 'WTDEL': {
        // Delay / Espera
        const waitDesc = `${node.data.days || 0}d ${node.data.hours || 0}h ${node.data.minutes || 0}m`;
        lead.activity_log.unshift({
          id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          timestamp: now,
          action: `Aguardando intervalo (${waitDesc})`,
        });
        branchResult = 'executed';
        break;
      }

      case 'CDEMA': {
        // Dividir caminho por Email (Abriu / Clicou)
        // Simulação com base no histórico recente de atividades
        const emailAction = node.data.event_type || 'opened';
        const hasOpened = lead.activity_log.some((a) => a.action.includes('Abriu email') || a.action.includes('Email enviado'));
        branchResult = hasOpened ? 'true' : 'false';
        lead.activity_log.unshift({
          id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          timestamp: now,
          action: `Verificação de Email (${emailAction}): Ramo ${branchResult === 'true' ? 'Positivo (Sim)' : 'Negativo (Não)'}`,
        });
        break;
      }

      case 'CDSEG': {
        // Dividir caminho por Segmentação ou Tag
        const tagCondition = node.data.segmentation_list_id;
        const matches = tagCondition ? lead.tags.includes(tagCondition) : true;
        branchResult = matches ? 'true' : 'false';
        lead.activity_log.unshift({
          id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          timestamp: now,
          action: `Verificação de Segmentação: Ramo ${branchResult === 'true' ? 'Positivo' : 'Negativo'}`,
        });
        break;
      }

      case 'CRMOP': {
        // Criar oportunidade no CRM
        const existingDeal = db.deals.find((d) => d.lead_id === lead.id);
        if (!existingDeal) {
          const newDeal = {
            id: `deal-${Date.now()}`,
            title: `Negociação - ${lead.company || lead.name}`,
            lead_id: lead.id,
            lead_name: lead.name,
            lead_email: lead.email,
            funnel_id: node.data.funnel || 'funnel-principal',
            stage_id: node.data.step || 'qualification',
            value: 5000,
            owner_id: node.data.owner || lead.owner_id || 'usr-1',
            owner_name: lead.owner_name || 'Consultor de Vendas',
            status: 'open' as const,
            created_at: now,
            updated_at: now,
          };
          db.deals.push(newDeal);
          lead.lifecycle_stage = 'Oportunidade';
          lead.activity_log.unshift({
            id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            timestamp: now,
            action: `Oportunidade criada no CRM: ${newDeal.title}`,
          });
        }
        branchResult = 'executed';
        break;
      }

      case 'ADTAG': {
        // Adicionar Tag
        const tag = node.data.tag_name;
        if (tag && !lead.tags.includes(tag)) {
          lead.tags.push(tag);
          lead.activity_log.unshift({
            id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            timestamp: now,
            action: `Tag adicionada: ${tag}`,
          });
        }
        branchResult = 'executed';
        break;
      }

      case 'RMTAG': {
        // Remover Tag
        const tag = node.data.tag_name;
        if (tag) {
          lead.tags = lead.tags.filter((t) => t !== tag);
          lead.activity_log.unshift({
            id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            timestamp: now,
            action: `Tag removida: ${tag}`,
          });
        }
        branchResult = 'executed';
        break;
      }

      case 'CGLST': {
        // Alterar Estágio do Lead
        const newStage = node.data.lifecycle_stage;
        if (newStage) {
          lead.lifecycle_stage = newStage;
          lead.activity_log.unshift({
            id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            timestamp: now,
            action: `Estágio alterado para: ${newStage}`,
          });
        }
        branchResult = 'executed';
        break;
      }

      default: {
        lead.activity_log.unshift({
          id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          timestamp: now,
          action: `Ação executada: ${node.type} (${node.data.title || node.type})`,
        });
        branchResult = 'executed';
        break;
      }
    }

    // Calcula próximo nó conectado pela relação
    const nextNodeId = wf.relations[node.id]?.[branchResult] || wf.relations[node.id]?.['executed'];
    if (nextNodeId) {
      this.executeNode(wf, lead, nextNodeId);
    } else {
      // Fim do fluxo para este lead
      if (wf.stats && wf.stats.active_leads > 0) {
        wf.stats.active_leads -= 1;
        wf.stats.completed_leads += 1;
      }
    }
  }
}
