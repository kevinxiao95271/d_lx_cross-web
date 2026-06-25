<template>
  <div class="admin-content">
    <div class="toolbar"><h3>文件管理</h3><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="fileName" label="文件名" min-width="180" />
      <el-table-column prop="fileType" label="文件类型" width="100" />
      <el-table-column prop="fileSize" label="大小" width="100" />
      <el-table-column prop="createTime" label="创建时间" width="170" />
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import { fetchFiles } from '@/services/sys.service'
import type { SysFile } from '@shared/types'

const loading = ref(false)
const list = ref<SysFile[]>([])
const total = ref(0)
const page = ref(1)

async function fetchList() {
  loading.value = true
  try {
    const data = await fetchFiles(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()
</script>
