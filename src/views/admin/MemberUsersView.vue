<template>
  <div class="admin-content">
    <div class="toolbar"><h3>会员管理</h3><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="username" label="用户名" width="120" />
      <el-table-column prop="packageName" label="套餐" width="120" />
      <el-table-column prop="startTime" label="开始时间" width="170" />
      <el-table-column prop="endTime" label="结束时间" width="170" />
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import { fetchMemberUsers } from '@/services/sys.service'
import type { MemberUser } from '@shared/types'

const loading = ref(false)
const list = ref<MemberUser[]>([])
const total = ref(0)
const page = ref(1)

async function fetchList() {
  loading.value = true
  try {
    const data = await fetchMemberUsers(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()
</script>
