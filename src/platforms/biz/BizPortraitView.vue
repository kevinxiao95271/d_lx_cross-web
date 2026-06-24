<template>
  <div>
    <div class="toolbar"><h3>人员画像</h3><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="personnelName" label="姓名" width="100" />
      <el-table-column prop="periodLabel" label="统计月份" width="120" />
      <el-table-column prop="totalAmount" label="业绩总额" width="120" />
      <el-table-column prop="orderCount" label="订单数" width="100" />
      <el-table-column prop="avgAmount" label="平均金额" width="120" />
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import http from '@shared/api/request'

const loading = ref(false)
const list = ref<any[]>([])
const total = ref(0)
const page = ref(1)

async function fetchList() { loading.value = true; try { const data = await http.get(`/api/biz/performance/portrait/page?page=${page.value}&size=10`); list.value = data.list; total.value = data.total } catch { } finally { loading.value = false } }
fetchList()
</script>
