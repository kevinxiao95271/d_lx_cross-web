<template>
  <div class="admin-content">
    <div class="toolbar"><h3>API密钥管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">创建密钥</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="appId" label="App ID" min-width="220" />
      <el-table-column prop="appSecret" label="App Secret" min-width="220" />
      <el-table-column prop="appName" label="应用名称" width="150" />
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }"><el-tag :type="(row as ApiKey).status===1?'success':'danger'" size="small">{{ (row as ApiKey).status===1?'启用':'停用' }}</el-tag></template>
      </el-table-column>
      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="handleEdit(row as ApiKey)">编辑</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row as ApiKey)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
    <el-dialog v-model="dialogVisible" title="密钥管理" width="500px">
      <el-form :model="editForm" label-width="100px">
        <el-form-item label="应用名称"><el-input v-model="editForm.appName" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" @click="handleSave">保存</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import * as sysApi from '@/services/sys.service'
import type { ApiKey, ApiKeyForm } from '@shared/types'

const loading = ref(false)
const list = ref<ApiKey[]>([])
const total = ref(0)
const page = ref(1)
const dialogVisible = ref(false)
const editForm = reactive<ApiKeyForm>({ id: undefined, appName: '' })

async function fetchList() {
  loading.value = true
  try {
    const data = await sysApi.fetchApiKeys(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()

function handleAdd() { Object.assign(editForm, { id: undefined, appName: '' }); dialogVisible.value = true }
function handleEdit(row: ApiKey) { Object.assign(editForm, { ...row }); dialogVisible.value = true }
async function handleSave() {
  await sysApi.updateApiKey(editForm.id!, editForm)
  ElMessage.success('保存成功'); dialogVisible.value = false; fetchList()
}
async function handleDelete(row: ApiKey) {
  await sysApi.deleteApiKey(row.id)
  ElMessage.success('删除成功'); fetchList()
}
</script>
