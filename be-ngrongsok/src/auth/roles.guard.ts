import { Injectable, CanActivate, ExecutionContext, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';

/**
 * RolesGuard - Implements Role-Based Access Control (RBAC)
 *
 * This guard:
 * 1. Checks if the route has required roles defined via @Roles decorator
 * 2. Compares the authenticated user's role with required roles
 * 3. Grants access if user's role matches one of the required roles
 * 4. Throws ForbiddenException if user doesn't have required role
 *
 * @example
 * @UseGuards(AuthGuard, RolesGuard)
 * @Roles('seller', 'collector')
 * @Post()
 * create() {}
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) { }

  canActivate(context: ExecutionContext): boolean {
    // Get required roles from the @Roles decorator
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // If no roles are required, allow access
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // Get the user from the request (attached by AuthGuard)
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // If user is not authenticated, deny access
    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }
    // If user dont have a role, deny acces
    if (!user.role) {
      throw new ForbiddenException('User has no role assigned');
    }

    // Check if user has required role
    const hasRole = requiredRoles.includes(user.role);

    if (!hasRole) {
      throw new ForbiddenException(
        `Access denied. Required roles: ${requiredRoles.join(', ')}. Your role: ${user.role}`,
      );
    }

    return true;
  }
}
