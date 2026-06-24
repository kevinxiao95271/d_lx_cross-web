<template>
  <div>
    <div class="toolbar"><h3>证照管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增证照</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="certName" label="证照名称" min-width="150" />
      <el-table-column prop="certNo" label="证照编号" width="150" />
      <el-table-column prop="certType" label="证照类型" width="120" />
      <el-table-column prop="holder" label="持有人" width="100" />
      <el-table-column prop="issueDate" label="签发日期" width="120" />
      <el-table-column prop="expireDate" label="到期日期" width="120" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button link type="info" size="small" @click="handleAttachments(row)">附件</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
    <el-dialog v-model="dialogVisible" title="新增证照" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="证照名称"><el-input v-model="form.certName" /></el-form-item>
        <el-form-item label="证照编号"><el-input v-model="form.certNo" /></el-form-item>
        <el-form-item label="证照类型"><el-select v-model="form.certType" style="width:100%"><el-option v-for="t in types" :key="t.id" :label="t.typeName" :value="t.typeCode" /></el-select></el-form-item>
        <el-form-item label="持有人"><el-input v-model="form.holder" /></el-form-item>
        <el-form-item label="签发日期"><el-input v-model="form.issueDate" /></el-form-item>
        <el-form-item label="到期日期"><el-input v-model="form.expireDate" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" @click="handleSave">保存</el-button></template>
    </el-dialog>
    <el-dialog v-model="attVisible" title="附件管理" width="600px">
      <el-table :data="attachments" border>
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="fileName" label="文件名" min-width="150" />
        <el-table-column prop="fileSize" label="大小" width="100" />
        <el-table-column label="操作" width="80">
          <template #default="{ row }"><el-popconfirm title="确定删除?" @confirm="handleAttDelete(row)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm></template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import http from '@shared/api/request'

const loading = ref(false)
const list = ref<any[]>([])
const total = ref(0)
const page = ref(1)
const dialogVisible = ref(false)
const form = reactive<Record<string, any>>({})
const types = ref<any[]>([])
const attVisible = ref(false)
const attachments = ref<any[]>([])
const currentCert = ref<any>({})

async function fetchList() { loading.value = true; try { const data = await http.get(`/api/cert/record/page?page=${page.value}&size=10`); list.value = data.list; total.value = data.total } catch { } finally { loading.value = false } }
async function loadTypes() { const data = await http.get('/api/cert/type/list'); types.value = data || [] }
fetchList(); loadTypes()

function handleAdd() { dialogVisible.value = true }
async function handleSave() { await http.post('/api/cert/record', form); ElMessage.success('创建成功'); dialogVisible.value = false; fetchList() }
function handleEdit(row: any) { ElMessage.info(`编辑证照: ${row.certName}`) }
async function handleDelete(row: any) { await http.delete(`/api/cert/record/${row.id}`); ElMessage.success('删除成功'); fetchList() }
async function handleAttachments(row: any) { currentCert.value = row; const data = await http.get(`/api/cert/record/attachment/list?certId=${row.id}`); attachments.value = data || []; attVisible.value = true }
async function handleAttDelete(row: any) { await http.delete(`/api/cert/record/attachment/${row.id}`); ElMessage.success('删除成功'); const data = await http.get(`/api/cert/record/attachment/list?certId=${currentCert.value.id}`); attachments.value = data || [] }
</script>
