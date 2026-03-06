import type { FastifyRequest, FastifyReply } from 'fastify';
import type { RoleType } from '@odymni/shared';

export function authorize(...allowedRoles: RoleType[]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const user = request.dbUser;
    if (!user) {
      reply.code(403).send({ error: 'Forbidden' });
      return;
    }
    if (!allowedRoles.includes(user.role as RoleType)) {
      reply.code(403).send({ error: 'Forbidden', message: 'Insufficient permissions' });
    }
  };
}
