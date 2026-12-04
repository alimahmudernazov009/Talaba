import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@prisma/client';
import { AuthenticatedUser } from './jwt.strategy';
import { ROLES_KEY } from './roles.decorator';

export function hasRequiredRole(
  userRole: UserRole | undefined,
  requiredRoles: UserRole[],
): boolean {
  return requiredRoles.length === 0 || (!!userRole && requiredRoles.includes(userRole));
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles =
      this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) ?? [];
    const request = context.switchToHttp().getRequest<{ user?: AuthenticatedUser }>();
    return hasRequiredRole(request.user?.role, roles);
  }
}
