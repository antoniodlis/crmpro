import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import workflowRoutes from './routes/workflowRoutes.js';
import leadRoutes from './routes/leadRoutes.js';
import emailRoutes from './routes/emailRoutes.js';
import crmRoutes from './routes/crmRoutes.js';
import accountRoutes from './routes/accountRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Rotas espelhadas e canônicas da API
app.use('/api/workflows', workflowRoutes);
app.use('/workflow-automation/api', workflowRoutes);
app.use('/web_api/v1/automation/workflows', workflowRoutes);

app.use('/api/leads', leadRoutes);
app.use('/api/contacts', leadRoutes);
app.use('/web_api/v1/contact_management', leadRoutes);

app.use('/api/emails', emailRoutes);
app.use('/api/templates', emailRoutes);

app.use('/api/crm', crmRoutes);
app.use('/api', crmRoutes);

app.use('/', accountRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'CRM Workflow Engine & Marketing Backend',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 CRM Backend & Workflow Engine rodando na porta ${PORT}`);
  console.log(`📍 Endpoint Health: http://localhost:${PORT}/health`);
  console.log(`📍 Workflows API:  http://localhost:${PORT}/api/workflows`);
  console.log(`📍 Actions Matrix: http://localhost:${PORT}/workflow-automation/api/actions`);
  console.log(`====================================================`);
});
