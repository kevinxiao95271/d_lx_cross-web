import http from '@shared/api/request'
import type { PaginatedData, VideoFile, TranscodeTask, TranscodeForm } from '@shared/types'

export function fetchVideoFiles(page: number, size: number = 10) {
  return http.get(`/api/video/file/page?page=${page}&size=${size}`) as Promise<PaginatedData<VideoFile>>
}

export function fetchVideoDetail(id: number | string) {
  return http.get(`/api/video/file/${id}`) as Promise<VideoFile>
}

export function fetchTranscodeTasks(fileId: number | string) {
  return http.get(`/api/video/file/transcode/${fileId}`) as Promise<TranscodeTask[]>
}

export function createVideoFile(data: { fileName: string }) {
  return http.post('/api/video/file', data) as Promise<unknown>
}

export function createTranscodeTask(data: TranscodeForm) {
  return http.post('/api/video/file/transcode', data) as Promise<unknown>
}

export function deleteVideoFile(id: number) {
  return http.delete(`/api/video/file/${id}`) as Promise<unknown>
}
