import type { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../services/db';

declare module 'fastify' {
  interface FastifyRequest {
    resolvedTenant: {
      tenantId: string;
      name: string;
      status: string;
      dbMode: string;
    } | null;
  }
}

export async function tenantResolver(request: FastifyRequest, reply: FastifyReply) {
  const user = request.dbUser;
  if (!user) return;

  // Internal users can operate across tenants — no tenant resolution needed
  if (user.isInternal) {
    request.resolvedTenant = null;
    return;
  }

  if (!user.tenantId) {
    reply.code(403).send({ error: 'Forbidden', message: 'No tenant assigned' });
    return;
  }

  const tenant = await prisma.tenant.findUnique({
    where: { id: user.tenantId },
    include: { connection: true },
  });

  if (!tenant) {
    reply.code(403).send({ error: 'Forbidden', message: 'Tenant not found' });
    return;
  }

  if (tenant.status === 'suspended') {
    reply.code(403).send({ error: 'Forbidden', message: 'Tenant suspended' });
    return;
  }

  request.resolvedTenant = {
    tenantId: tenant.id,
    name: tenant.name,
    status: tenant.status,
    dbMode: tenant.connection?.dbMode ?? 'shared',
  };
}
