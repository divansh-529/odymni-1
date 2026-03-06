import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../../services/db';
import { authorize } from '../../middleware/authorization';
import { Role } from '@odymni/shared';

const createTenantSchema = z.object({
  name: z.string().min(1),
  tenantType: z.enum(['shared', 'dedicated']),
  plan: z.string().optional(),
  region: z.string().optional(),
  adminEmail: z.string().email(),
});

export async function adminTenantRoutes(app: FastifyInstance) {
  // GET /api/admin/tenants
  app.get('/', { preHandler: authorize(Role.SUPER_ADMIN, Role.SUPPORT_ADMIN, Role.BILLING_ADMIN) }, async () => {
    const tenants = await prisma.tenant.findMany({
      include: { connection: true, _count: { select: { users: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return { tenants };
  });

  // GET /api/admin/tenants/:id
  app.get('/:id', { preHandler: authorize(Role.SUPER_ADMIN, Role.SUPPORT_ADMIN, Role.BILLING_ADMIN) }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const tenant = await prisma.tenant.findUnique({
      where: { id },
      include: { connection: true, users: { select: { id: true, email: true, role: true, status: true, createdAt: true } } },
    });
    if (!tenant) return reply.code(404).send({ error: 'Tenant not found' });
    return { tenant };
  });

  // POST /api/admin/tenants
  app.post('/', { preHandler: authorize(Role.SUPER_ADMIN) }, async (request, reply) => {
    const result = createTenantSchema.safeParse(request.body);
    if (!result.success) return reply.code(400).send({ error: 'Validation error', issues: result.error.issues });

    const { name, tenantType, plan, region } = result.data;

    const tenant = await prisma.$transaction(async (tx) => {
      const t = await tx.tenant.create({
        data: { name, tenantType, plan, region, status: 'active' },
      });
      await tx.tenantConnection.create({
        data: {
          tenantId: t.id,
          dbMode: tenantType,
          dbHost: null,
          dbName: null,
          secretReference: null,
        },
      });
      await tx.auditLog.create({
        data: {
          action: 'TENANT_CREATED',
          tenantId: t.id,
          actorUserId: request.dbUser?.userId,
          metadata: JSON.stringify({ name, tenantType, plan }),
        },
      });
      return t;
    });

    return reply.code(201).send({ tenant });
  });

  // PATCH /api/admin/tenants/:id/status
  app.patch('/:id/status', { preHandler: authorize(Role.SUPER_ADMIN) }, async (request) => {
    const { id } = request.params as { id: string };
    const { status } = request.body as { status: 'active' | 'suspended' };

    const tenant = await prisma.tenant.update({
      where: { id },
      data: { status },
    });

    await prisma.auditLog.create({
      data: {
        action: status === 'suspended' ? 'TENANT_SUSPENDED' : 'TENANT_REACTIVATED',
        tenantId: id,
        actorUserId: request.dbUser?.userId,
      },
    });

    return { tenant };
  });
}
