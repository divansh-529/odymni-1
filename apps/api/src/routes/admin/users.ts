import type { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { prisma } from '../../services/db';
import { authorize } from '../../middleware/authorization';
import { Role } from '@odymni/shared';

const inviteUserSchema = z.object({
  email: z.string().email(),
  role: z.enum([Role.TENANT_ADMIN, Role.COMPLIANCE_MANAGER, Role.VIEWER]),
  tenantId: z.string().uuid(),
  tempPassword: z.string().min(8),
});

export async function adminUserRoutes(app: FastifyInstance) {
  // POST /api/admin/users/invite
  app.post('/invite', { preHandler: authorize(Role.SUPER_ADMIN) }, async (request, reply) => {
    const result = inviteUserSchema.safeParse(request.body);
    if (!result.success) return reply.code(400).send({ error: 'Validation error', issues: result.error.issues });

    const { email, role, tenantId, tempPassword } = result.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return reply.code(409).send({ error: 'User already exists' });

    const passwordHash = await bcrypt.hash(tempPassword, 12);

    const user = await prisma.user.create({
      data: {
        email,
        role,
        tenantId,
        isInternal: false,
        status: 'active',
        passwordHash,
      },
    });

    await prisma.auditLog.create({
      data: {
        action: 'USER_INVITED',
        tenantId,
        actorUserId: request.dbUser?.userId,
        metadata: JSON.stringify({ email, role }),
      },
    });

    return reply.code(201).send({
      user: { userId: user.id, email: user.email, role: user.role, tenantId: user.tenantId },
    });
  });
}
