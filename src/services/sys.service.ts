import http from '@shared/api/request'
import type { PaginatedData, ApiKey, ApiKeyForm, SysFile, LoginLog, OperLog, MemberUser, MemberPackage } from '@shared/types'

// ===== API密钥 =====
export function fetchApiKeys(page: number, size: number = 10) {
  return http.get(`/api/key/page?page=${page}&size=${size}`) as Promise<PaginatedData<ApiKey>>
}

export function createApiKey(data: ApiKeyForm) {
  return http.post('/api/key', data) as Promise<unknown>
}

export function updateApiKey(id: number, data: ApiKeyForm) {
  return http.put(`/api/key/${id}`, data) as Promise<unknown>
}

export function deleteApiKey(id: number) {
  return http.delete(`/api/key/${id}`) as Promise<unknown>
}

// ===== 文件 =====
export function fetchFiles(page: number, size: number = 10) {
  return http.get(`/api/sys/file/page?page=${page}&size=${size}`) as Promise<PaginatedData<SysFile>>
}

// ===== 日志 =====
export function fetchLoginLogs(page: number, size: number = 10) {
  return http.get(`/api/sys/log/login/page?page=${page}&size=${size}`) as Promise<PaginatedData<LoginLog>>
}

export function fetchOperLogs(page: number, size: number = 10) {
  return http.get(`/api/sys/log/oper/page?page=${page}&size=${size}`) as Promise<PaginatedData<OperLog>>
}

// ===== 会员 =====
export function fetchMemberUsers(page: number, size: number = 10) {
  return http.get(`/api/member/user/page?page=${page}&size=${size}`) as Promise<PaginatedData<MemberUser>>
}

export function fetchMemberPackages(page: number, size: number = 10) {
  return http.get(`/api/member/package/page?page=${page}&size=${size}`) as Promise<PaginatedData<MemberPackage>>
}
