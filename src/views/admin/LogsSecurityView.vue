<template>
  <div class="admin-content">
    <div class="toolbar"><h3>登录日志</h3><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="username" label="用户名" width="120" />
      <el-table-column prop="ip" label="IP地址" width="140" />
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }"><el-tag :type="(row as LoginLog).status===1?'success':'danger'" size="small">{{ (row as LoginLog).status===1?'成功':'失败' }}</el-tag></template>
      </el-table-column>
      <el-table-column prop="createTime" label="登录时间" width="170" />
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import { fetchLoginLogs } from '@/services/sys.service'
import type { LoginLog } from '@shared/types'

const loading = ref(false)
const list = ref<LoginLog[]>([])
const total = ref(0)
const page = ref(1)

async function fetchList() {
  loading.value = true
  try {
    const data = await fetchLoginLogs(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()
</script>
