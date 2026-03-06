import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import { authRoutes } from './routes/auth';
import { adminTenantRoutes } from './routes/admin/tenants';
import { adminUserRoutes } from './routes/admin/users';
import { adminStatsRoutes } from './routes/admin/stats';
import { adminAllUserRoutes } from './routes/admin/allUsers';
import { adminAuditRoutes } from './routes/admin/auditLog';
import { tenantDocumentRoutes } from './routes/tenant/documents';
import { tenantUserRoutes } from './routes/tenant/users';
import { authMiddleware } from './middleware/auth';
import { userLoader } from './middleware/userLoader';
import { tenantResolver } from './middleware/tenantResolver';

const app = Fastify({ logger: true });

app.register(cors, {
  origin: ['http://localhost:3000'],
  credentials: true,
});

app.register(jwt, {
  secret: process.env.JWT_SECRET || 'fallback-secret',
});

// Public routes (no auth)
app.register(authRoutes, { prefix: '/auth' });

// Protected routes — middleware chain applied inside each plugin
app.register(
  async (instance) => {
    instance.addHook('onRequest', authMiddleware);
    instance.addHook('onRequest', userLoader);
    instance.addHook('onRequest', tenantResolver);

    instance.register(adminTenantRoutes, { prefix: '/admin/tenants' });
    instance.register(adminUserRoutes, { prefix: '/admin/users' });
    instance.register(adminStatsRoutes, { prefix: '/admin/stats' });
    instance.register(adminAllUserRoutes, { prefix: '/admin/all-users' });
    instance.register(adminAuditRoutes, { prefix: '/admin/audit' });
    instance.register(tenantDocumentRoutes, { prefix: '/tenant/documents' });
    instance.register(tenantUserRoutes, { prefix: '/tenant/users' });
  },
  { prefix: '/api' }
);

app.get('/health', async () => ({ status: 'ok' }));

const start = async () => {
  try {
    await app.listen({ port: Number(process.env.PORT) || 4000, host: '0.0.0.0' });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
