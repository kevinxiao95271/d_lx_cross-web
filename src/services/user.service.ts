import http from '@shared/api/request'
import type { PaginatedData, User, UserForm } from '@shared/types'

export function fetchUsers(page: number, size: number = 10, keyword?: string) {
  let url = `/api/sys/user/page?page=${page}&size=${size}`
  if (keyword) url += `&keyword=${encodeURIComponent(keyword)}`
  return http.get(url) as Promise<PaginatedData<User>>
}

export function updateUser(id: number, data: UserForm) {
  return http.put(`/api/sys/user/${id}`, data) as Promise<unknown>
}
