<template>
  <div>
    <h3>业绩看板</h3>
    <el-row :gutter="16" style="margin-bottom:16px">
      <el-col :span="8"><el-card><div class="stat"><p class="stat-num">¥{{ fmt(overview.total) }}</p><p>总业绩额</p></div></el-card></el-col>
      <el-col :span="8"><el-card><div class="stat"><p class="stat-num">¥{{ fmt(overview.monthTotal) }}</p><p>本月业绩</p></div></el-card></el-col>
      <el-col :span="8"><el-card><div class="stat"><p class="stat-num">{{ overview.cnt || 0 }}</p><p>业绩笔数</p></div></el-card></el-col>
    </el-row>
    <el-row :gutter="16">
      <el-col :span="12"><el-card><div id="trendChart" style="height:300px" /></el-card></el-col>
      <el-col :span="12"><el-card><div id="distChart" style="height:300px" /></el-card></el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, nextTick } from 'vue'
import * as bizApi from '@/services/biz.service'
import type { PerformanceOverview, TrendItem, DistributionItem } from '@shared/types'
import * as echarts from 'echarts'

const overview = reactive<PerformanceOverview>({ total: 0, monthTotal: 0, cnt: 0 })
const trend = ref<TrendItem[]>([])
const distribution = ref<DistributionItem[]>([])
const fmt = (n: number | undefined) => (n ?? 0).toFixed(2)

onMounted(async () => {
  try {
    const [o, t, d] = await Promise.all([
      bizApi.fetchPerformanceOverview(),
      bizApi.fetchPerformanceTrend(),
      bizApi.fetchPerformanceDistribution(),
    ])
    Object.assign(overview, o)
    trend.value = t
    distribution.value = d

    await nextTick()
    renderTrend()
    renderDist()
  } catch { }
})

function renderTrend() {
  const dom = document.getElementById('trendChart')
  if (!dom) return
  const chart = echarts.init(dom)
  chart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: trend.value.map(i => i.label) },
    yAxis: { type: 'value' },
    series: [{ name: '业绩', type: 'line', data: trend.value.map(i => i.value), areaStyle: {} }],
  })
}

function renderDist() {
  const dom = document.getElementById('distChart')
  if (!dom) return
  const chart = echarts.init(dom)
  chart.setOption({
    tooltip: { trigger: 'item' },
    series: [{ type: 'pie', radius: ['40%', '70%'], data: distribution.value.map(i => ({ name: i.label || i.name, value: i.value })) }],
  })
}
</script>

<style scoped>
.stat { text-align: center; padding: 16px; }
.stat-num { font-size: 28px; font-weight: bold; color: #409eff; margin-bottom: 4px; }
</style>
