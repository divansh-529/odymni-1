import type { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { prisma } from '../../services/db';
import { authorize } from '../../middleware/authorization';
import { Role } from '@odymni/shared';

const inviteSchema = z.object({
  email: z.string().email(),
  role: z.enum([Role.COMPLIANCE_MANAGER, Role.VIEWER]),
  tempPassword: z.string().min(8),
});

export async function tenantUserRoutes(app: FastifyInstance) {
  // GET /api/tenant/users
  app.get('/', { preHandler: authorize(Role.TENANT_ADMIN, Role.COMPLIANCE_MANAGER, Role.VIEWER) }, async (request, reply) => {
    const tenant = request.resolvedTenant;
    if (!tenant) return reply.code(403).send({ error: 'Forbidden' });

    const users = await prisma.user.findMany({
      where: { tenantId: tenant.tenantId },
      select: { id: true, email: true, role: true, status: true, createdAt: true, lastLoginAt: true },
      orderBy: { createdAt: 'desc' },
    });

    return { users };
  });

  // POST /api/tenant/users/invite
  app.post('/invite', { preHandler: authorize(Role.TENANT_ADMIN) }, async (request, reply) => {
    const tenant = request.resolvedTenant;
    if (!tenant) return reply.code(403).send({ error: 'Forbidden' });

    const result = inviteSchema.safeParse(request.body);
    if (!result.success) return reply.code(400).send({ error: 'Validation error', issues: result.error.issues });

    const { email, role, tempPassword } = result.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return reply.code(409).send({ error: 'User already exists' });

    const passwordHash = await bcrypt.hash(tempPassword, 12);

    const user = await prisma.user.create({
      data: {
        email,
        role,
        tenantId: tenant.tenantId,
        isInternal: false,
        status: 'active',
        passwordHash,
      },
    });

    await prisma.auditLog.create({
      data: {
        action: 'USER_INVITED',
        tenantId: tenant.tenantId,
        actorUserId: request.dbUser?.userId,
        metadata: JSON.stringify({ email, role }),
      },
    });

    return reply.code(201).send({ user: { userId: user.id, email: user.email, role: user.role } });
  });

  // PATCH /api/tenant/users/:userId/status
  app.patch('/:userId/status', { preHandler: authorize(Role.TENANT_ADMIN) }, async (request, reply) => {
    const tenant = request.resolvedTenant;
    if (!tenant) return reply.code(403).send({ error: 'Forbidden' });

    const { userId } = request.params as { userId: string };
    const { status } = request.body as { status: 'active' | 'suspended' };

    // Ensure user belongs to this tenant
    const user = await prisma.user.findFirst({ where: { id: userId, tenantId: tenant.tenantId } });
    if (!user) return reply.code(404).send({ error: 'User not found' });

    const updated = await prisma.user.update({ where: { id: userId }, data: { status } });

    await prisma.auditLog.create({
      data: {
        action: status === 'suspended' ? 'USER_SUSPENDED' : 'USER_REACTIVATED',
        tenantId: tenant.tenantId,
        actorUserId: request.dbUser?.userId,
        metadata: JSON.stringify({ targetUserId: userId }),
      },
    });

    return { user: { userId: updated.id, email: updated.email, status: updated.status } };
  });
}
