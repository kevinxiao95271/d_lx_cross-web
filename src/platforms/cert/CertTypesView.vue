<template>
  <div>
    <div class="toolbar"><h3>证照类型</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增类型</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="typeName" label="类型名称" min-width="160" />
      <el-table-column prop="typeCode" label="编码" width="120" />
      <el-table-column prop="sort" label="排序" width="80" />
      <el-table-column label="操作" width="140" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" :title="form.id ? '编辑类型' : '新增类型'" width="400px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="类型名称"><el-input v-model="form.typeName" /></el-form-item>
        <el-form-item label="编码"><el-input v-model="form.typeCode" /></el-form-item>
        <el-form-item label="排序"><el-input-number v-model="form.sort" :min="0" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" @click="handleSave">保存</el-button></template>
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
const form = reactive<Record<string, any>>({})

async function fetchList() { loading.value = true; try { const data = await http.get('/api/cert/type/list'); list.value = data || [] } catch { } finally { loading.value = false } }
fetchList()

function handleAdd() { Object.assign(form, { id: undefined, typeName: '', typeCode: '', sort: 99 }); dialogVisible.value = true }
function handleEdit(row: any) { Object.assign(form, { ...row }); dialogVisible.value = true }
async function handleSave() {
  if (form.id) await http.put(`/api/cert/type/${form.id}`, form)
  else await http.post('/api/cert/type', form)
  ElMessage.success('保存成功'); dialogVisible.value = false; fetchList()
}
async function handleDelete(row: any) { await http.delete(`/api/cert/type/${row.id}`); ElMessage.success('删除成功'); fetchList() }
</script>
