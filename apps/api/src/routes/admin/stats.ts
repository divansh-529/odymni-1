import type { FastifyInstance } from 'fastify';
import { prisma } from '../../services/db';
import { authorize } from '../../middleware/authorization';
import { Role } from '@odymni/shared';

export async function adminStatsRoutes(app: FastifyInstance) {
  // GET /api/admin/stats — platform-wide overview
  app.get('/', { preHandler: authorize(Role.SUPER_ADMIN, Role.SUPPORT_ADMIN, Role.BILLING_ADMIN) }, async () => {
    const [tenantCount, userCount, documentCount, auditCount, tenants] = await Promise.all([
      prisma.tenant.count(),
      prisma.user.count({ where: { isInternal: false } }),
      prisma.document.count(),
      prisma.auditLog.count(),
      prisma.tenant.findMany({
        select: { plan: true, status: true, createdAt: true },
      }),
    ]);

    const activeTenants = tenants.filter((t) => t.status === 'active').length;
    const suspendedTenants = tenants.filter((t) => t.status === 'suspended').length;

    const planBreakdown: Record<string, number> = {};
    for (const t of tenants) {
      const plan = t.plan || 'unknown';
      planBreakdown[plan] = (planBreakdown[plan] || 0) + 1;
    }

    // Tenants created in last 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const newTenants = tenants.filter((t) => new Date(t.createdAt) >= thirtyDaysAgo).length;

    return {
      tenants: { total: tenantCount, active: activeTenants, suspended: suspendedTenants, newLast30Days: newTenants },
      users: { total: userCount },
      documents: { total: documentCount },
      auditLogs: { total: auditCount },
      planBreakdown,
    };
  });
}
