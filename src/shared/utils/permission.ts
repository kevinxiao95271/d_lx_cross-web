import router from '@/router'
import { useAuthStore } from '@shared/stores/auth'

export function hasPermission(perm: string): boolean {
  const auth = useAuthStore()
  if (auth.isSuperAdmin) return true
  return auth.permissions.includes(perm)
}

export function hasAnyPermission(...perms: string[]): boolean {
  return perms.some((p) => hasPermission(p))
}

export function hasAllPermissions(...perms: string[]): boolean {
  return perms.every((p) => hasPermission(p))
}

export function hasRole(roleKey: string): boolean {
  const auth = useAuthStore()
  return auth.roles.includes(roleKey)
}

export function usePermission() {
  return { hasPermission, hasAnyPermission, hasAllPermissions, hasRole }
}
