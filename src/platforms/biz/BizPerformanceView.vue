<template>
  <div>
    <div class="toolbar"><h3>业绩管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增业绩</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="amount" label="金额" width="120" />
      <el-table-column prop="category" label="分类" width="100" />
      <el-table-column prop="performanceDate" label="业绩日期" width="120" />
      <el-table-column prop="source" label="来源" width="100" />
      <el-table-column label="操作" width="120" fixed="right">
        <template #default="{ row }"><el-popconfirm title="确定删除?" @confirm="handleDelete(row as Performance)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm></template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import * as bizApi from '@/services/biz.service'
import type { Performance } from '@shared/types'

const loading = ref(false)
const list = ref<Performance[]>([])
const total = ref(0)
const page = ref(1)

async function fetchList() {
  loading.value = true
  try {
    const data = await bizApi.fetchPerformances(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()

function handleAdd() { ElMessage.info('新增业绩功能开发中') }
async function handleDelete(row: Performance) {
  await bizApi.deletePerformance(row.id)
  ElMessage.success('删除成功'); fetchList()
}
</script>
