import { Router, Request, Response } from 'express';
import { db } from '../store.js';

const router = Router();

// Rota espelhada: /me
router.get('/me', (req: Request, res: Response) => {
  const admin = db.users[0] || {
    id: 'usr-1',
    name: 'Administrador da Conta',
    email: 'admin@suaempresa.com.br',
    role: 'admin',
  };

  res.json({
    id: admin.id,
    name: admin.name,
    email: admin.email,
    roles: ['admin', 'marketing', 'sales'],
    account: {
      id: 'acc-enterprise-01',
      name: 'Minha Empresa Marketing & CRM',
      timezone: 'America/Sao_Paulo',
      language: 'pt-BR',
    },
  });
});

// Rota espelhada: /web_api/v1/account_management/platform_accounts
router.get('/web_api/v1/account_management/platform_accounts', (req: Request, res: Response) => {
  res.json({
    platform_account_id: '168607844604561158',
    platform_account_name: 'Minha Empresa Marketing & CRM',
    subscriptions: {
      rdsm: {
        platform_service_code: 'rdsm',
        platform_service_name: 'Marketing Automation & Email CRM',
        plan: 'PRO Enterprise',
        status: 'active',
      },
      rdsc: {
        platform_service_code: 'rdsc',
        platform_service_name: 'CRM de Vendas Integrado',
        plan: 'Unlimited',
        status: 'active',
      },
    },
  });
});

export default router;
