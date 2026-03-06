import type { FastifyInstance } from 'fastify';
import { prisma } from '../../services/db';
import { authorize } from '../../middleware/authorization';
import { Role } from '@odymni/shared';

export async function adminAuditRoutes(app: FastifyInstance) {
  // GET /api/admin/audit
  app.get('/', { preHandler: authorize(Role.SUPER_ADMIN, Role.SUPPORT_ADMIN) }, async (request) => {
    const { tenantId, action, limit = '50', offset = '0' } = request.query as {
      tenantId?: string;
      action?: string;
      limit?: string;
      offset?: string;
    };

    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        where: {
          ...(tenantId && { tenantId }),
          ...(action && { action: { contains: action } }),
        },
        include: {
          tenant: { select: { id: true, name: true } },
          actor: { select: { id: true, email: true, role: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: Number(limit),
        skip: Number(offset),
      }),
      prisma.auditLog.count({
        where: {
          ...(tenantId && { tenantId }),
          ...(action && { action: { contains: action } }),
        },
      }),
    ]);

    return { logs, total, limit: Number(limit), offset: Number(offset) };
  });
}
