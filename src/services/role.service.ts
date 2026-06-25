import http from '@shared/api/request'
import type { PaginatedData, Role, RoleForm } from '@shared/types'

export function fetchRoles() {
  return http.get('/api/sys/role/list') as Promise<Role[]>
}

export function createRole(data: RoleForm) {
  return http.post('/api/sys/role', data) as Promise<unknown>
}

export function updateRole(id: number, data: RoleForm) {
  return http.put(`/api/sys/role/${id}`, data) as Promise<unknown>
}

export function deleteRole(id: number) {
  return http.delete(`/api/sys/role/${id}`) as Promise<unknown>
}

export function fetchRoleMenus(roleId: number) {
  return http.get(`/api/sys/role/${roleId}/menus`) as Promise<number[]>
}

export function saveRoleMenus(roleId: number, menuIds: number[]) {
  return http.post(`/api/sys/role/${roleId}/menus`, menuIds) as Promise<unknown>
}
