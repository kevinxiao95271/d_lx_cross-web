<template>
  <div class="admin-content">
    <div class="toolbar"><h3>菜单管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增菜单</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading" row-key="id" default-expand-all>
      <el-table-column prop="name" label="菜单名称" min-width="180" />
      <el-table-column prop="type" label="类型" width="80"><template #default="{ row }">{{ (row as MenuNode).type === 'M' ? '目录' : (row as MenuNode).type === 'C' ? '菜单' : '按钮' }}</template></el-table-column>
      <el-table-column prop="perms" label="权限标识" min-width="160" />
      <el-table-column prop="path" label="路由" width="150" />
      <el-table-column prop="sort" label="排序" width="60" />
      <el-table-column label="操作" width="120" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="handleEdit(row as MenuNode)">编辑</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row as MenuNode)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import * as menuApi from '@/services/menu.service'
import type { MenuNode } from '@shared/types'

const loading = ref(false)
const list = ref<MenuNode[]>([])

async function fetchList() {
  loading.value = true
  try { list.value = await menuApi.fetchMenuList() } catch { } finally { loading.value = false }
}
fetchList()

function handleAdd() { ElMessage.info('请在菜单表中添加菜单后刷新') }
function handleEdit(row: MenuNode) { ElMessage.info(`编辑菜单: ${row.name} (ID=${row.id})`) }
async function handleDelete(row: MenuNode) {
  await menuApi.deleteMenu(row.id)
  ElMessage.success('删除成功')
  fetchList()
}
</script>
