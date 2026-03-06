import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../../services/db';
import { authorize } from '../../middleware/authorization';
import { Role } from '@odymni/shared';

const coverageSchema = z.object({
  coverageStatus: z.enum(['Covered', 'Partial', 'Gap', 'Not Applicable']).nullable().optional(),
  analysisNotes: z.string().nullable().optional(),
});

export async function tenantDocumentRoutes(app: FastifyInstance) {
  // GET /api/tenant/documents
  app.get(
    '/',
    { preHandler: authorize(Role.TENANT_ADMIN, Role.COMPLIANCE_MANAGER, Role.VIEWER) },
    async (request, reply) => {
      const tenant = request.resolvedTenant;
      if (!tenant) return reply.code(403).send({ error: 'Forbidden' });

      const { status, docType, workstream, search } = request.query as {
        status?: string;
        docType?: string;
        workstream?: string;
        search?: string;
      };

      const documents = await prisma.document.findMany({
        where: {
          tenantId: tenant.tenantId,
          ...(status && { status }),
          ...(docType && { docType }),
          ...(workstream && {
            OR: [{ workstream1: workstream }, { workstream2: workstream }],
          }),
          ...(search && {
            OR: [
              { fileName: { contains: search } },
              { folderName: { contains: search } },
            ],
          }),
        },
        orderBy: { nextReview: 'asc' },
      });

      // Build summary counts
      const summary = {
        total: documents.length,
        upToDate: documents.filter((d) => d.status === 'Up-to-date').length,
        expired: documents.filter((d) => d.status?.includes('Expired') || d.status?.includes('Past due')).length,
        urgent: documents.filter((d) => d.status?.includes('Urgent') || d.alert?.includes('Urgent')).length,
        missingInfo: documents.filter((d) => d.status?.includes('Missing Info')).length,
        skipped: documents.filter((d) => d.status?.includes('Skipped')).length,
      };

      return { documents, summary };
    }
  );

  // GET /api/tenant/documents/:id
  app.get(
    '/:id',
    { preHandler: authorize(Role.TENANT_ADMIN, Role.COMPLIANCE_MANAGER, Role.VIEWER) },
    async (request, reply) => {
      const tenant = request.resolvedTenant;
      if (!tenant) return reply.code(403).send({ error: 'Forbidden' });

      const { id } = request.params as { id: string };
      const doc = await prisma.document.findFirst({
        where: { id, tenantId: tenant.tenantId },
      });

      if (!doc) return reply.code(404).send({ error: 'Document not found' });
      return { document: doc };
    }
  );

  // PATCH /api/tenant/documents/:id/coverage
  app.patch(
    '/:id/coverage',
    { preHandler: authorize(Role.TENANT_ADMIN, Role.COMPLIANCE_MANAGER) },
    async (request, reply) => {
      const tenant = request.resolvedTenant;
      if (!tenant) return reply.code(403).send({ error: 'Forbidden' });

      const { id } = request.params as { id: string };
      const result = coverageSchema.safeParse(request.body);
      if (!result.success) return reply.code(400).send({ error: 'Validation error', issues: result.error.issues });

      const existing = await prisma.document.findFirst({ where: { id, tenantId: tenant.tenantId } });
      if (!existing) return reply.code(404).send({ error: 'Document not found' });

      const doc = await prisma.document.update({
        where: { id },
        data: {
          ...(result.data.coverageStatus !== undefined && { coverageStatus: result.data.coverageStatus }),
          ...(result.data.analysisNotes !== undefined && { analysisNotes: result.data.analysisNotes }),
          lastAnalyzedAt: new Date(),
        },
      });

      return { document: doc };
    }
  );

  // GET /api/tenant/documents/workstreams — unique workstream list for this tenant
  app.get(
    '/workstreams',
    { preHandler: authorize(Role.TENANT_ADMIN, Role.COMPLIANCE_MANAGER, Role.VIEWER) },
    async (request, reply) => {
      const tenant = request.resolvedTenant;
      if (!tenant) return reply.code(403).send({ error: 'Forbidden' });

      const docs = await prisma.document.findMany({
        where: { tenantId: tenant.tenantId },
        select: { workstream1: true },
      });

      const workstreams = [...new Set(docs.map((d) => d.workstream1).filter(Boolean))].sort();
      return { workstreams };
    }
  );
}
