import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchMenuTree } from '@/services/menu.service'
import type { MenuNode } from '@shared/types'

export const useMenuStore = defineStore('menu', () => {
  const menuTree = ref<MenuNode[]>([])

  async function loadMenuTree() {
    menuTree.value = await fetchMenuTree()
  }

  return { menuTree, fetchMenuTree: loadMenuTree }
})
