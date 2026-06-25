import http from '@shared/api/request'
import type {
  PaginatedData, Contract, ContractForm, ContractApprovalForm,
  Performance, PerformanceOverview, TrendItem, DistributionItem,
  Personnel, PerformancePortrait,
} from '@shared/types'

// ===== 合同 =====
export function fetchContracts(page: number, size: number = 10, keyword?: string) {
  let url = `/api/biz/contract/page?page=${page}&size=${size}`
  if (keyword) url += `&keyword=${encodeURIComponent(keyword)}`
  return http.get(url) as Promise<PaginatedData<Contract>>
}

export function fetchContractDetail(id: number | string) {
  return http.get(`/api/biz/contract/${id}`) as Promise<Contract>
}

export function createContract(data: ContractForm) {
  return http.post('/api/biz/contract', data) as Promise<unknown>
}

export function deleteContract(id: number) {
  return http.delete(`/api/biz/contract/${id}`) as Promise<unknown>
}

export function submitContractApproval(data: ContractApprovalForm) {
  return http.post('/api/biz/contract/approval', data) as Promise<unknown>
}

// ===== 业绩 =====
export function fetchPerformances(page: number, size: number = 10) {
  return http.get(`/api/biz/performance/page?page=${page}&size=${size}`) as Promise<PaginatedData<Performance>>
}

export function deletePerformance(id: number) {
  return http.delete(`/api/biz/performance/${id}`) as Promise<unknown>
}

export function fetchPerformanceOverview() {
  return http.get('/api/biz/performance/overview') as Promise<PerformanceOverview>
}

export function fetchPerformanceTrend(period: string = 'month') {
  return http.get(`/api/biz/performance/trend?period=${period}`) as Promise<TrendItem[]>
}

export function fetchPerformanceDistribution(dimension: string = 'category') {
  return http.get(`/api/biz/performance/distribution?dimension=${dimension}`) as Promise<DistributionItem[]>
}

// ===== 人员 =====
export function fetchPersonnelList(page: number, size: number = 10) {
  return http.get(`/api/biz/personnel/page?page=${page}&size=${size}`) as Promise<PaginatedData<Personnel>>
}

export function deletePersonnel(id: number) {
  return http.delete(`/api/biz/personnel/${id}`) as Promise<unknown>
}

// ===== 人员画像 =====
export function fetchPerformancePortraits(page: number, size: number = 10) {
  return http.get(`/api/biz/performance/portrait/page?page=${page}&size=${size}`) as Promise<PaginatedData<PerformancePortrait>>
}
