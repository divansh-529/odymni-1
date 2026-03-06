import type { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { prisma } from '../services/db';
import type { JwtPayload, RoleType } from '@odymni/shared';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function authRoutes(app: FastifyInstance) {
  // POST /auth/login
  app.post('/login', async (request, reply) => {
    const result = loginSchema.safeParse(request.body);
    if (!result.success) {
      return reply.code(400).send({ error: 'Validation error', issues: result.error.issues });
    }

    const { email, password } = result.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.passwordHash) {
      return reply.code(401).send({ error: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return reply.code(401).send({ error: 'Invalid credentials' });
    }

    if (user.status === 'suspended') {
      return reply.code(403).send({ error: 'Account suspended' });
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role as RoleType,
      tenantId: user.tenantId,
      isInternal: user.isInternal,
    };

    const token = app.jwt.sign(payload, {
      expiresIn: process.env.JWT_EXPIRES_IN || '8h',
    });

    return reply.send({
      token,
      user: {
        userId: user.id,
        email: user.email,
        role: user.role,
        tenantId: user.tenantId,
        isInternal: user.isInternal,
      },
    });
  });

  // GET /auth/me (protected)
  app.get('/me', async (request, reply) => {
    try {
      await request.jwtVerify();
    } catch {
      return reply.code(401).send({ error: 'Unauthorized' });
    }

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

    if (!user) return reply.code(404).send({ error: 'User not found' });

    return reply.send({ user });
  });
}
