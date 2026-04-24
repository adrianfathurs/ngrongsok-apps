import { SetMetadata } from '@nestjs/common';

/**
 * Enum for user roles (type-safe)
 */
export enum UserRole {
  SELLER = 'seller',
  COLLECTOR = 'collector',
  COURIER = 'courier',
  ADMIN = 'admin',
}

/**
 * Metadata key
 */
export const ROLES_KEY = 'roles';

/**
 * Roles decorator
 *
 * @example
 * @Roles(UserRole.SELLER, UserRole.COLLECTOR)
 */
export const Roles = (...roles: UserRole[]) =>
  SetMetadata(ROLES_KEY, roles);

/**
 * Optional helper decorators (biar clean)
 */
export const SellerOnly = () => Roles(UserRole.SELLER);
export const CollectorOnly = () => Roles(UserRole.COLLECTOR);
export const CourierOnly = () => Roles(UserRole.COURIER);
export const AdminOnly = () => Roles(UserRole.ADMIN);