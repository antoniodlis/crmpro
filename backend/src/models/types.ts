export interface WorkflowEntrypoint {
  id: string;
  type: string; // e.g. 'FORM_CONVERSION', 'TAG_ADDED', 'MANUAL_ENTRY'
  config: Record<string, any>;
}

export interface WorkflowNode {
  id: string;
  type: string; // e.g. 'SDEMA', 'WTDEL', 'CDEMA', 'CRMOP', 'ADTAG', etc.
  data: Record<string, any>;
  position?: { x: number; y: number };
}

export interface WorkflowConfigurations {
  priority: string;
  status: 'active' | 'disabled' | 'draft';
  workflow_type: string;
}

export interface Workflow {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  entrypoints: WorkflowEntrypoint[];
  nodes: WorkflowNode[];
  relations: Record<string, Record<string, string>>; // node_id -> { "executed": next_node_id } or { "true": n1, "false": n2 }
  configurations: WorkflowConfigurations;
  legacy_workflow_id?: string | null;
  stats?: {
    total_leads_entered: number;
    active_leads: number;
    completed_leads: number;
  };
}

export type LifecycleStage = 'Lead' | 'Qualificado' | 'Oportunidade' | 'Cliente';

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  details?: Record<string, any>;
}

export interface LeadScoring {
  profile: 'A' | 'B' | 'C' | 'D';
  score: number;
}

export interface LeadCustomFields {
  website?: string;
  city?: string;
  state?: string;
  segment?: string;
  employees?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  [key: string]: any;
}

export interface Lead {
  id: string;
  email: string;
  name: string;
  company?: string;
  job_title?: string;
  phone?: string;
  lifecycle_stage: LifecycleStage;
  tags: string[];
  lead_scoring?: LeadScoring;
  custom_fields?: LeadCustomFields;
  owner_id?: string;
  owner_name?: string;
  legal_base?: string;
  current_workflows?: Record<string, { nodeId: string; enteredAt: string; status: 'waiting' | 'in_progress' | 'completed' }>;
  activity_log: ActivityLog[];
  created_at: string;
  updated_at: string;
}

export interface EmailTemplate {
  id: string;
  title: string;
  subject: string;
  body_html: string;
  from_name: string;
  from_email: string;
  stats: {
    sent: number;
    delivered: number;
    opened: number;
    clicked: number;
  };
  created_at: string;
  updated_at: string;
}

export interface Deal {
  id: string;
  title: string;
  lead_id: string;
  lead_name: string;
  lead_email: string;
  funnel_id: string;
  stage_id: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'won' | 'lost';
  value: number;
  owner_id: string;
  owner_name: string;
  status: 'open' | 'won' | 'lost';
  created_at: string;
  updated_at: string;
}

export interface WorkflowActionDefinition {
  type: string;
  description: string;
  paths: string[];
  description_values_empty?: string;
  description_values_format?: string;
  advanced?: boolean;
  form?: {
    title: string;
    fields: Array<{
      id: string;
      description: string;
      type?: string;
      options?: Array<{ label: string; value: any }>;
    }>;
  };
}
