import type { PageParams, PaginatedData } from '@shared/types'

export function pageParams(params: Record<string, unknown>): PageParams {
  return {
    page: (params.page as number) || 1,
    size: (params.size as number) || 10,
    ...params,
  }
}

export function buildQuery(params: Record<string, unknown>): string {
  const qs = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join('&')
  return qs ? `?${qs}` : ''
}
