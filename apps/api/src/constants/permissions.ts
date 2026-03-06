import { Role, type RoleType } from '@odymni/shared';

// Permission matrix: route key → allowed roles
export const PERMISSIONS: Record<string, RoleType[]> = {
  // Internal admin actions
  'GET /admin/tenants': [Role.SUPER_ADMIN, Role.SUPPORT_ADMIN, Role.BILLING_ADMIN],
  'POST /admin/tenants': [Role.SUPER_ADMIN],
  'PATCH /admin/tenants/status': [Role.SUPER_ADMIN],
  'POST /admin/users/invite': [Role.SUPER_ADMIN],

  // Tenant-scoped actions
  'GET /tenant/documents': [Role.TENANT_ADMIN, Role.COMPLIANCE_MANAGER, Role.VIEWER],
  'GET /tenant/users': [Role.TENANT_ADMIN],
  'POST /tenant/users/invite': [Role.TENANT_ADMIN],
  'PATCH /tenant/users/status': [Role.TENANT_ADMIN],
};

export function isAllowed(routeKey: string, role: RoleType): boolean {
  const allowed = PERMISSIONS[routeKey];
  if (!allowed) return false;
  return allowed.includes(role);
}
