export const Role = {
  // Internal (Odymni staff)
  SUPER_ADMIN: 'SUPER_ADMIN',
  SUPPORT_ADMIN: 'SUPPORT_ADMIN',
  BILLING_ADMIN: 'BILLING_ADMIN',
  // Customer (inside a tenant)
  TENANT_ADMIN: 'TENANT_ADMIN',
  COMPLIANCE_MANAGER: 'COMPLIANCE_MANAGER',
  VIEWER: 'VIEWER',
} as const;

export type RoleType = (typeof Role)[keyof typeof Role];

export const INTERNAL_ROLES: RoleType[] = [
  Role.SUPER_ADMIN,
  Role.SUPPORT_ADMIN,
  Role.BILLING_ADMIN,
];

export const CUSTOMER_ROLES: RoleType[] = [
  Role.TENANT_ADMIN,
  Role.COMPLIANCE_MANAGER,
  Role.VIEWER,
];

export function isInternalRole(role: RoleType): boolean {
  return INTERNAL_ROLES.includes(role);
}
