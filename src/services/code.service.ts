import http from '@shared/api/request'
import type { PaginatedData, CodeFile, CodeFileForm } from '@shared/types'

export function fetchCodeFiles(page: number, size: number = 10) {
  return http.get(`/api/code/file/page?page=${page}&size=${size}`) as Promise<PaginatedData<CodeFile>>
}

export function createCodeFile(data: CodeFileForm) {
  return http.post('/api/code/file', data) as Promise<unknown>
}

export function deleteCodeFile(id: number) {
  return http.delete(`/api/code/file/${id}`) as Promise<unknown>
}
