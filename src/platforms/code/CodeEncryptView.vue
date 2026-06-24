<template>
  <div>
    <div class="toolbar"><h3>加密详情 - {{ detail.fileName || '加载中...' }}</h3></div>
    <el-card>
      <el-descriptions :column="2" border v-loading="loading">
        <el-descriptions-item label="文件名">{{ detail.fileName }}</el-descriptions-item>
        <el-descriptions-item label="加密状态">
          <el-tag :type="statusType(detail.encryptStatus)">{{ statusText(detail.encryptStatus) }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="PHP版本">{{ detail.phpVersion || '-' }}</el-descriptions-item>
        <el-descriptions-item label="加密算法">{{ detail.encryptAlg || 'AES-256' }}</el-descriptions-item>
        <el-descriptions-item label="文件大小">{{ formatSize(detail.fileSize) }}</el-descriptions-item>
        <el-descriptions-item label="加密时间">{{ detail.encryptTime || '-' }}</el-descriptions-item>
      </el-descriptions>
      <div style="margin-top:20px">
        <el-button type="primary" @click="handleEncrypt" :loading="encrypting" :disabled="detail.encryptStatus!==0">开始加密</el-button>
        <el-button type="success" :disabled="detail.encryptStatus!==2" @click="handleDownload">下载加密文件</el-button>
        <el-button @click="refresh">刷新状态</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import http from '@shared/api/request'

const route = useRoute()
const loading = ref(false)
const encrypting = ref(false)
const detail = reactive<Record<string, any>>({})
let timer: any = null

function statusType(s: number) { return ['info', 'warning', 'success', 'danger'][s] || 'info' }
function statusText(s: number) { return ['待加密', '加密中', '已完成', '失败'][s] || '未知' }
function formatSize(b: number) { if (!b) return '0 B'; const u = ['B', 'KB', 'MB']; let i = 0, s = b; while (s >= 1024 && i < 2) { s /= 1024; i++ } return s.toFixed(1) + ' ' + u[i] }

async function refresh() {
  loading.value = true
  try {
    const data = await http.get(`/api/code/file/${route.params.id}`)
    Object.assign(detail, data)
  } catch { } finally { loading.value = false }
}

async function handleEncrypt() {
  encrypting.value = true
  try {
    await http.post(`/api/code/file/${route.params.id}/encrypt`)
    ElMessage.success('加密任务已提交，正在轮询状态...')
    detail.encryptStatus = 1
    // poll
    timer = setInterval(async () => {
      await refresh()
      if (detail.encryptStatus === 2 || detail.encryptStatus === 3) {
        clearInterval(timer)
        timer = null
        if (detail.encryptStatus === 2) ElMessage.success('加密完成')
        else ElMessage.error('加密失败')
      }
    }, 2000)
  } catch { } finally { encrypting.value = false }
}

function handleDownload() {
  ElMessage.info('下载请使用MinIO文件URL')
}

onMounted(() => refresh())
onUnmounted(() => { if (timer) clearInterval(timer) })
</script>
