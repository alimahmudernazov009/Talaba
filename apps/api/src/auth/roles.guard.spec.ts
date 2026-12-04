import { UserRole } from '@prisma/client';
import { hasRequiredRole } from './roles.guard';

describe('role permissions', () => {
  it('allows only explicitly permitted roles', () => {
    expect(hasRequiredRole(UserRole.SUPER_ADMIN, [UserRole.SUPER_ADMIN])).toBe(true);
    expect(hasRequiredRole(UserRole.STUDENT, [UserRole.CONTENT_ADMIN])).toBe(false);
    expect(hasRequiredRole(undefined, [UserRole.SUPER_ADMIN])).toBe(false);
  });

  it('allows public metadata with no role restriction', () => {
    expect(hasRequiredRole(undefined, [])).toBe(true);
  });
});
