import { defineStore } from 'pinia'
import { ref } from 'vue'
import http from '@shared/api/request'
import type { MenuNode } from '@shared/types'

export const useMenuStore = defineStore('menu', () => {
  const menuTree = ref<MenuNode[]>([])

  async function fetchMenuTree() {
    const data = await http.get('/api/sys/menu/tree')
    menuTree.value = data || []
  }

  return { menuTree, fetchMenuTree }
})
