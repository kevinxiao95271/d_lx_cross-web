<template>
  <div class="admin-content">
    <div class="toolbar"><h3>套餐管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增套餐</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="packageName" label="套餐名称" min-width="150" />
      <el-table-column prop="packageLevel" label="等级" width="100" />
      <el-table-column prop="price" label="价格" width="100" />
      <el-table-column prop="durationDays" label="有效天数" width="100" />
      <el-table-column prop="status" label="状态" width="80"><template #default="{ row }"><el-tag :type="row.status===1?'success':'info'" size="small">{{ row.status===1?'启用':'停用' }}</el-tag></template></el-table-column>
      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" :title="editForm.id ? '编辑套餐' : '新增套餐'" width="500px">
      <el-form :model="editForm" label-width="100px">
        <el-form-item label="套餐名称"><el-input v-model="editForm.packageName" /></el-form-item>
        <el-form-item label="等级"><el-select v-model="editForm.packageLevel"><el-option label="普通" value="NORMAL" /><el-option label="高级" value="ADVANCED" /><el-option label="企业" value="ENTERPRISE" /></el-select></el-form-item>
        <el-form-item label="价格"><el-input-number v-model="editForm.price" :min="0" :precision="2" /></el-form-item>
        <el-form-item label="有效天数"><el-input-number v-model="editForm.durationDays" :min="1" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import http from '@shared/api/request'

const loading = ref(false)
const list = ref<any[]>([])
const dialogVisible = ref(false)
const editForm = reactive<Record<string, any>>({})

async function fetchList() {
  loading.value = true
  try { const data = await http.get('/api/member/package/list'); list.value = data || [] } catch { } finally { loading.value = false }
}
fetchList()

function handleAdd() {
  Object.assign(editForm, { id: undefined, packageName: '', packageLevel: 'NORMAL', price: 0, durationDays: 30 })
  dialogVisible.value = true
}
function handleEdit(row: any) {
  Object.assign(editForm, { ...row })
  dialogVisible.value = true
}
async function handleSave() {
  try {
    if (editForm.id) await http.put(`/api/member/package/${editForm.id}`, editForm)
    else await http.post('/api/member/package', editForm)
    ElMessage.success('保存成功')
    dialogVisible.value = false
    fetchList()
  } catch { }
}
async function handleDelete(row: any) {
  await http.delete(`/api/member/package/${row.id}`)
  ElMessage.success('删除成功')
  fetchList()
}
</script>
