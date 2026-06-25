<template>
  <div>
    <div class="toolbar"><h3>人员管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增人员</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="name" label="姓名" width="100" />
      <el-table-column prop="department" label="部门" width="120" />
      <el-table-column prop="position" label="职位" width="120" />
      <el-table-column prop="phone" label="手机号" width="130" />
      <el-table-column label="操作" width="120" fixed="right">
        <template #default="{ row }">
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row as Personnel)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import * as bizApi from '@/services/biz.service'
import type { Personnel } from '@shared/types'

const loading = ref(false)
const list = ref<Personnel[]>([])
const total = ref(0)
const page = ref(1)

async function fetchList() {
  loading.value = true
  try {
    const data = await bizApi.fetchPersonnelList(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()
function handleAdd() { ElMessage.info('新增人员功能开发中') }
async function handleDelete(row: Personnel) {
  await bizApi.deletePersonnel(row.id)
  ElMessage.success('删除成功'); fetchList()
}
</script>
