import http from '@shared/api/request'
import type { MenuNode, PaginatedData } from '@shared/types'

export function fetchMenuTree() {
  return http.get('/api/sys/menu/tree') as Promise<MenuNode[]>
}

export function fetchMenuList() {
  return http.get('/api/sys/menu/list') as Promise<MenuNode[]>
}

export function deleteMenu(id: number) {
  return http.delete(`/api/sys/menu/${id}`) as Promise<unknown>
}
