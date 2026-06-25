<template>
  <div class="admin-content">
    <div class="toolbar"><h3>操作日志</h3><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="username" label="操作人" width="120" />
      <el-table-column prop="operation" label="操作描述" min-width="200" />
      <el-table-column prop="method" label="请求方式" width="80" />
      <el-table-column prop="ip" label="IP" width="140" />
      <el-table-column prop="createTime" label="操作时间" width="170" />
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import { fetchOperLogs } from '@/services/sys.service'
import type { OperLog } from '@shared/types'

const loading = ref(false)
const list = ref<OperLog[]>([])
const total = ref(0)
const page = ref(1)

async function fetchList() {
  loading.value = true
  try {
    const data = await fetchOperLogs(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()
</script>
