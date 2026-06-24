<template>
  <div>
    <div class="toolbar"><h3>合同详情</h3><el-button @click="$router.back()">返回</el-button></div>
    <el-card v-loading="loading">
      <el-descriptions :column="2" border v-if="detail.id">
        <el-descriptions-item label="合同编号">{{ detail.contractNo }}</el-descriptions-item>
        <el-descriptions-item label="合同名称">{{ detail.contractName }}</el-descriptions-item>
        <el-descriptions-item label="状态"><el-tag :type="statusType(detail.status)">{{ statusText(detail.status) }}</el-tag></el-descriptions-item>
        <el-descriptions-item label="金额">¥{{ detail.amount }}</el-descriptions-item>
        <el-descriptions-item label="甲方">{{ detail.partyA }}</el-descriptions-item>
        <el-descriptions-item label="乙方">{{ detail.partyB }}</el-descriptions-item>
        <el-descriptions-item label="审批层级">{{ detail.approvalLevel }}</el-descriptions-item>
        <el-descriptions-item label="当前层级">{{ detail.currentLevel }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <h4 style="margin:16px 0">审批记录</h4>
    <el-table :data="approvals" border stripe>
      <el-table-column prop="approvalLevel" label="审批层级" width="100" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }"><el-tag :type="row.status===1?'success':row.status===2?'danger':'info'" size="small">{{ row.status===1?'通过':row.status===2?'驳回':'待审批' }}</el-tag></template>
      </el-table-column>
      <el-table-column prop="comment" label="审批意见" min-width="200" />
      <el-table-column prop="handleTime" label="处理时间" width="170" />
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import http from '@shared/api/request'

const route = useRoute()
const loading = ref(false)
const detail = reactive<Record<string, any>>({})
const approvals = ref<any[]>([])

function statusType(s: number) { return ['info','warning','success','danger',''][s]||'info' }
function statusText(s: number) { return ['草稿','审批中','已通过','已驳回','已作废'][s]||'未知' }

onMounted(async () => {
  loading.value = true
  try {
    const [{ data: d }, { data: a }] = await Promise.all([
      http.get(`/api/biz/contract?contractId=${route.params.id}`),
      http.get(`/api/biz/contract/approval/list?contractId=${route.params.id}`),
    ])
    Object.assign(detail, d.data)
    approvals.value = a.data || []
  } catch { } finally { loading.value = false }
})
</script>
