<template>
  <div>
    <div class="toolbar">
      <h3>合同管理</h3>
      <div style="display:flex;gap:8px">
        <el-input v-model="keyword" placeholder="搜索合同名称" clearable style="width:200px" @keyup.enter="onSearch" @clear="onSearch">
          <template #prefix><el-icon><Search /></el-icon></template>
        </el-input>
        <el-button :icon="RefreshRight" circle @click="reset" :loading="loading" />
        <el-button type="primary" @click="handleAdd">新增合同</el-button>
      </div>
    </div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="contractNo" label="合同编号" width="140" />
      <el-table-column prop="contractName" label="合同名称" min-width="160" />
      <el-table-column prop="amount" label="金额" width="120" />
      <el-table-column prop="status" label="状态" width="90">
        <template #default="{ row }"><el-tag :type="getStatusType((row as Contract).status)" size="small">{{ getStatusText((row as Contract).status) }}</el-tag></template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="170" />
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="$router.push(`/biz/contracts/${(row as Contract).id}`)">详情</el-button>
          <el-button link type="success" size="small" v-if="(row as Contract).status===0" @click="handleApprove(row as Contract)">提交审批</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row as Contract)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
    <el-dialog v-model="dialogVisible" title="新增合同" width="600px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="合同编号"><el-input v-model="form.contractNo" /></el-form-item>
        <el-form-item label="合同名称"><el-input v-model="form.contractName" /></el-form-item>
        <el-form-item label="甲方"><el-input v-model="form.partyA" /></el-form-item>
        <el-form-item label="乙方"><el-input v-model="form.partyB" /></el-form-item>
        <el-form-item label="金额"><el-input-number v-model="form.amount" :min="0" :precision="2" style="width:200px" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" @click="handleSave">保存</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight, Search } from '@element-plus/icons-vue'
import * as bizApi from '@/services/biz.service'
import type { Contract, ContractForm } from '@shared/types'

const loading = ref(false)
const list = ref<Contract[]>([])
const total = ref(0)
const page = ref(1)
const keyword = ref('')
const dialogVisible = ref(false)
const form = reactive<ContractForm & { partyA: string; partyB: string }>({
  contractNo: '', contractName: '', partyA: '', partyB: '', amount: 0,
})

function getStatusType(s: number) { return ['info','warning','success','danger',''][s]||'info' }
function getStatusText(s: number) { return ['草稿','审批中','已通过','已驳回','已作废'][s]||'未知' }

async function fetchList() {
  loading.value = true
  try {
    const data = await bizApi.fetchContracts(page.value, 10, keyword.value || undefined)
    list.value = data.list
    total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()

function onSearch() { page.value = 1; fetchList() }
function reset() { keyword.value = ''; page.value = 1; fetchList() }

function handleAdd() {
  Object.assign(form, { contractNo: '', contractName: '', partyA: '', partyB: '', amount: 0 })
  dialogVisible.value = true
}
async function handleSave() {
  await bizApi.createContract(form)
  ElMessage.success('创建成功'); dialogVisible.value = false; fetchList()
}
async function handleDelete(row: Contract) {
  await bizApi.deleteContract(row.id)
  ElMessage.success('删除成功'); fetchList()
}
async function handleApprove(row: Contract) {
  await bizApi.submitContractApproval({ contractId: row.id, approvalLevel: 1, approverId: 1, status: 0 })
  ElMessage.success('已提交审批'); fetchList()
}
</script>
