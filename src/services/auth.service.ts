import http from '@shared/api/request'
import type { LoginResult, UserInfo } from '@shared/types'

export function login(account: string, password: string) {
  return http.post('/api/sys/user/login', { account, password }) as Promise<LoginResult>
}

export function fetchCurrentUser() {
  return http.get('/api/sys/user/current') as Promise<UserInfo>
}
