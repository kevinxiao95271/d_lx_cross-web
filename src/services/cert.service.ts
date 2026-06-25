import http from '@shared/api/request'
import type {
  PaginatedData, CertRecord, CertRecordForm, CertType, CertAttachment,
} from '@shared/types'

export function fetchCertRecords(page: number, size: number = 10) {
  return http.get(`/api/cert/record/page?page=${page}&size=${size}`) as Promise<PaginatedData<CertRecord>>
}

export function createCertRecord(data: CertRecordForm) {
  return http.post('/api/cert/record', data) as Promise<unknown>
}

export function deleteCertRecord(id: number) {
  return http.delete(`/api/cert/record/${id}`) as Promise<unknown>
}

export function fetchCertTypes() {
  return http.get('/api/cert/type/list') as Promise<CertType[]>
}

export function fetchCertTypePage(page: number, size: number = 10) {
  return http.get(`/api/cert/type/page?page=${page}&size=${size}`) as Promise<PaginatedData<CertType>>
}

export function createCertType(data: Partial<CertType>) {
  return http.post('/api/cert/type', data) as Promise<unknown>
}

export function deleteCertType(id: number) {
  return http.delete(`/api/cert/type/${id}`) as Promise<unknown>
}

export function fetchCertAttachments(certId: number) {
  return http.get(`/api/cert/record/attachment/list?certId=${certId}`) as Promise<CertAttachment[]>
}

export function deleteCertAttachment(id: number) {
  return http.delete(`/api/cert/record/attachment/${id}`) as Promise<unknown>
}
