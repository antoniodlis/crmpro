export interface WorkflowNode {
  id: string;
  type: string;
  data: Record<string, any>;
  position?: { x: number; y: number };
}

export interface WorkflowEntrypoint {
  id: string;
  type: string;
  config: Record<string, any>;
}

export interface Workflow {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  entrypoints: WorkflowEntrypoint[];
  nodes: WorkflowNode[];
  relations: Record<string, Record<string, string>>;
  configurations: {
    priority: string;
    status: 'active' | 'disabled' | 'draft';
    workflow_type: string;
  };
  stats?: {
    total_leads_entered: number;
    active_leads: number;
    completed_leads: number;
  };
}

export interface WorkflowActionDef {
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
  lifecycle_stage: 'Lead' | 'Qualificado' | 'Oportunidade' | 'Cliente';
  tags: string[];
  lead_scoring?: LeadScoring;
  custom_fields?: LeadCustomFields;
  owner_id?: string;
  owner_name?: string;
  legal_base?: string;
  activity_log: Array<{
    id: string;
    timestamp: string;
    action: string;
    details?: any;
  }>;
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

export interface DealTask {
  id: string;
  title: string;
  type: 'call' | 'meeting' | 'email' | 'task';
  due_date: string;
  completed: boolean;
}

export interface DealNote {
  id: string;
  text: string;
  created_at: string;
  author: string;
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
  probability?: number;
  expected_close_date?: string;
  loss_reason?: string;
  tasks?: DealTask[];
  notes?: DealNote[];
  owner_id: string;
  owner_name: string;
  status: 'open' | 'won' | 'lost';
  created_at: string;
  updated_at: string;
}

export interface DashboardMetrics {
  totalLeads: number;
  totalWorkflows: number;
  activeWorkflows: number;
  totalDeals: number;
  totalDealsValue: number;
  wonDealsValue: number;
  financialForecast?: {
    totalOpenValue: number;
    weightedForecast: number;
    wonDealsValue: number;
    avgDealTicket: number;
  };
  marketingFunnel?: {
    visitors: number;
    leads: number;
    opportunities: number;
    customers: number;
    conversionRates: {
      visitorToLead: string;
      leadToOpportunity: string;
      opportunityToCustomer: string;
    };
  };
  emailMetrics: {
    sent: number;
    opened: number;
    clicked: number;
    openRate: string;
    clickRate: string;
  };
  pipelineStages: Array<{
    id: string;
    title: string;
    count: number;
  }>;
  topCampaigns?: Array<{
    id: string;
    title: string;
    sent: number;
    opened: number;
    clicked: number;
    openRate: string;
    clickRate: string;
  }>;
  recentActivityFeed?: Array<{
    id: string;
    timestamp: string;
    action: string;
    leadName?: string;
    leadEmail?: string;
  }>;
}
