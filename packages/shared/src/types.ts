import type { RoleType } from './roles';

export type TenantType = 'shared' | 'dedicated';
export type TenantStatus = 'active' | 'suspended';
export type UserStatus = 'active' | 'suspended';
export type DocumentStatus =
  | 'Up-to-date'
  | 'Expired'
  | 'Urgent'
  | 'Missing Info'
  | 'Skipped (non-Design)';

export interface AuthUser {
  userId: string;
  email: string;
  role: RoleType;
  tenantId: string | null;
  isInternal: boolean;
  status: UserStatus;
}

export interface JwtPayload {
  sub: string; // user_id
  email: string;
  role: RoleType;
  tenantId: string | null;
  isInternal: boolean;
  iat?: number;
  exp?: number;
}
