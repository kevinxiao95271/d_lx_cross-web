import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import http from '@shared/api/request'
import router from '@/router'
import type { UserInfo, LoginResult } from '@shared/types'

export const useAuthStore = defineStore('auth', () => {
  const token = ref('')
  const userId = ref(0)
  const username = ref('')
  const roles = ref<string[]>([])
  const permissions = ref<string[]>([])
  const userInfo = ref<UserInfo | null>(null)

  const isLoggedIn = computed(() => !!token.value)
  const isSuperAdmin = computed(() => roles.value.includes('super_admin'))

  async function fetchUserInfo() {
    const data = await http.get('/api/sys/user/current')
    userInfo.value = data as any
    roles.value = (data as any).roles || []
    permissions.value = (data as any).permissions || []
  }

  async function login(account: string, password: string) {
    const data = await http.post('/api/sys/user/login', { account, password })
    const result: LoginResult = data as any
    token.value = result.token
    userId.value = result.userId
    username.value = result.username
    roles.value = result.roles || []
    permissions.value = result.permissions || []
    await fetchUserInfo()
    return result
  }

  function logout() {
    token.value = ''
    userId.value = 0
    username.value = ''
    roles.value = []
    permissions.value = []
    userInfo.value = null
    router.push('/login')
  }

  return {
    token, userId, username, roles, permissions, userInfo,
    isLoggedIn, isSuperAdmin,
    login, logout, fetchUserInfo,
  }
}, {
  persist: {
    key: 'lx-auth',
    pick: ['token', 'userId', 'username', 'roles', 'permissions'],
  },
})
