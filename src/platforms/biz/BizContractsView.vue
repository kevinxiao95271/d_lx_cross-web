<template>
  <div>
    <div class="toolbar"><h3>合同管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增合同</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="contractNo" label="合同编号" width="140" />
      <el-table-column prop="contractName" label="合同名称" min-width="160" />
      <el-table-column prop="amount" label="金额" width="120" />
      <el-table-column prop="status" label="状态" width="90">
        <template #default="{ row }"><el-tag :type="getStatusType(row.status)" size="small">{{ getStatusText(row.status) }}</el-tag></template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="170" />
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="$router.push(`/biz/contracts/${row.id}`)">详情</el-button>
          <el-button link type="success" size="small" v-if="row.status===0" @click="handleApprove(row)">提交审批</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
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
import { RefreshRight } from '@element-plus/icons-vue'
import http from '@shared/api/request'

const loading = ref(false)
const list = ref<any[]>([])
const total = ref(0)
const page = ref(1)
const dialogVisible = ref(false)
const form = reactive({ contractNo: '', contractName: '', partyA: '', partyB: '', amount: 0 })

function getStatusType(s: number) { return ['info','warning','success','danger',''][s]||'info' }
function getStatusText(s: number) { return ['草稿','审批中','已通过','已驳回','已作废'][s]||'未知' }

async function fetchList() { loading.value = true; try { const data = await http.get(`/api/biz/contract/page?page=${page.value}&size=10`); list.value = data.list; total.value = data.total } catch { } finally { loading.value = false } }
fetchList()

function handleAdd() { Object.assign(form, { contractNo: '', contractName: '', partyA: '', partyB: '', amount: 0 }); dialogVisible.value = true }
async function handleSave() { await http.post('/api/biz/contract', form); ElMessage.success('创建成功'); dialogVisible.value = false; fetchList() }
async function handleDelete(row: any) { await http.delete(`/api/biz/contract/${row.id}`); ElMessage.success('删除成功'); fetchList() }
async function handleApprove(row: any) { await http.post('/api/biz/contract/approval', { contractId: row.id, approvalLevel: 1, approverId: 1, status: 0 }); ElMessage.success('已提交审批'); fetchList() }
</script>
