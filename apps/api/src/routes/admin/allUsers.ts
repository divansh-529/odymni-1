import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../../services/db';
import { authorize } from '../../middleware/authorization';
import { Role } from '@odymni/shared';

const statusSchema = z.object({ status: z.enum(['active', 'suspended']) });

export async function adminAllUserRoutes(app: FastifyInstance) {
  // GET /api/admin/all-users — all non-internal users across all tenants
  app.get('/', { preHandler: authorize(Role.SUPER_ADMIN, Role.SUPPORT_ADMIN) }, async (request) => {
    const { tenantId, role, status, search } = request.query as {
      tenantId?: string;
      role?: string;
      status?: string;
      search?: string;
    };

    const users = await prisma.user.findMany({
      where: {
        ...(tenantId && { tenantId }),
        ...(role && { role }),
        ...(status && { status }),
        ...(search && {
          OR: [{ email: { contains: search } }],
        }),
      },
      include: { tenant: { select: { id: true, name: true, plan: true } } },
      orderBy: { createdAt: 'desc' },
    });

    return { users };
  });

  // PATCH /api/admin/all-users/:id/status
  app.patch('/:id/status', { preHandler: authorize(Role.SUPER_ADMIN) }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const result = statusSchema.safeParse(request.body);
    if (!result.success) return reply.code(400).send({ error: 'Invalid status' });

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return reply.code(404).send({ error: 'User not found' });

    const updated = await prisma.user.update({
      where: { id },
      data: { status: result.data.status },
    });

    await prisma.auditLog.create({
      data: {
        action: result.data.status === 'suspended' ? 'USER_SUSPENDED' : 'USER_REACTIVATED',
        tenantId: user.tenantId,
        actorUserId: request.dbUser?.userId,
        metadata: JSON.stringify({ targetUserId: id }),
      },
    });

    return { user: updated };
  });
}
