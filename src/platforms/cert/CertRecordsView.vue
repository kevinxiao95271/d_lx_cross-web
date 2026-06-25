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
          <el-button link type="primary" size="small" @click="handleEdit(row as CertRecord)">编辑</el-button>
          <el-button link type="info" size="small" @click="handleAttachments(row as CertRecord)">附件</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row as CertRecord)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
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
          <template #default="{ row }"><el-popconfirm title="确定删除?" @confirm="handleAttDelete(row as CertAttachment)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm></template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import * as certApi from '@/services/cert.service'
import type { CertRecord, CertType, CertAttachment } from '@shared/types'

const loading = ref(false)
const list = ref<CertRecord[]>([])
const total = ref(0)
const page = ref(1)
const dialogVisible = ref(false)
const form = reactive<{ certName: string; certNo: string; certType: string; holder?: string; issueDate?: string; expireDate?: string }>({ certName: '', certNo: '', certType: '' })
const types = ref<CertType[]>([])
const attVisible = ref(false)
const attachments = ref<CertAttachment[]>([])
const currentCert = ref<CertRecord>({} as CertRecord)

async function fetchList() {
  loading.value = true
  try {
    const data = await certApi.fetchCertRecords(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
async function loadTypes() { types.value = await certApi.fetchCertTypes() }
fetchList(); loadTypes()

function handleAdd() { dialogVisible.value = true }
async function handleSave() {
  await certApi.createCertRecord(form)
  ElMessage.success('创建成功'); dialogVisible.value = false; fetchList()
}
function handleEdit(row: CertRecord) { ElMessage.info(`编辑证照: ${row.certName}`) }
async function handleDelete(row: CertRecord) {
  await certApi.deleteCertRecord(row.id)
  ElMessage.success('删除成功'); fetchList()
}
async function handleAttachments(row: CertRecord) {
  currentCert.value = row
  attachments.value = await certApi.fetchCertAttachments(row.id)
  attVisible.value = true
}
async function handleAttDelete(row: CertAttachment) {
  await certApi.deleteCertAttachment(row.id)
  ElMessage.success('删除成功')
  attachments.value = await certApi.fetchCertAttachments(currentCert.value.id)
}
</script>
