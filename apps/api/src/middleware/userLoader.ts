import type { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../services/db';
import type { JwtPayload } from '@odymni/shared';

declare module 'fastify' {
  interface FastifyRequest {
    dbUser: {
      userId: string;
      email: string;
      role: string;
      tenantId: string | null;
      isInternal: boolean;
      status: string;
    } | null;
  }
}

export async function userLoader(request: FastifyRequest, reply: FastifyReply) {
  const payload = request.user as JwtPayload;

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    select: {
      id: true,
      email: true,
      role: true,
      tenantId: true,
      isInternal: true,
      status: true,
    },
  });

  if (!user) {
    reply.code(403).send({ error: 'Forbidden', message: 'User not found' });
    return;
  }

  if (user.status === 'suspended') {
    reply.code(403).send({ error: 'Forbidden', message: 'Account suspended' });
    return;
  }

  request.dbUser = {
    userId: user.id,
    email: user.email,
    role: user.role,
    tenantId: user.tenantId,
    isInternal: user.isInternal,
    status: user.status,
  };
}
