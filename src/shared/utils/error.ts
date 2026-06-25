import type { AxiosError } from 'axios'

/** 提取错误消息 */
export function getErrorMessage(error: unknown, fallback = '操作失败'): string {
  if (typeof error === 'string') return error
  if (error instanceof Error) return error.message
  const axErr = error as AxiosError<{ msg?: string }>
  return axErr?.response?.data?.msg || axErr?.message || fallback
}

/** 显示错误并返回消息 */
export function showError(error: unknown, fallback = '操作失败'): string {
  const msg = getErrorMessage(error, fallback)
  ElMessage.error(msg)
  return msg
}
