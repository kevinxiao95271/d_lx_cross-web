import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import router from '@/router'
import * as authService from '@/services/auth.service'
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
    userInfo.value = await authService.fetchCurrentUser()
    roles.value = userInfo.value?.roles || []
    permissions.value = userInfo.value?.permissions || []
  }

  async function login(account: string, password: string) {
    const result: LoginResult = await authService.login(account, password)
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
