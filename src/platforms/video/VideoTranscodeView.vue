<template>
  <div>
    <h3>转码管理 - {{ detail.fileName }}</h3>
    <el-card style="margin-top:16px">
      <el-descriptions :column="2" border v-loading="loading">
        <el-descriptions-item label="视频名称">{{ detail.fileName }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ statusText(detail.status) }}</el-descriptions-item>
        <el-descriptions-item label="时长">{{ detail.duration }}秒</el-descriptions-item>
        <el-descriptions-item label="原始格式">{{ detail.originalFormat }}</el-descriptions-item>
      </el-descriptions>
      <div style="margin-top:20px">
        <el-button type="primary" @click="handleAdd">新增转码任务</el-button>
      </div>
    </el-card>
    <el-card style="margin-top:16px">
      <template #header><h4>转码任务列表</h4></template>
      <el-table :data="tasks" border v-loading="loading">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="targetFormat" label="目标格式" width="100" />
        <el-table-column prop="outputPath" label="输出路径" min-width="180" />
        <el-table-column label="状态" width="80">
          <template #default="{ row }"><el-tag :type="taskStatusType(row.status)" size="small">{{ taskStatusText(row.status) }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
      </el-table>
    </el-card>
    <el-dialog v-model="dialogVisible" title="新增转码任务" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="目标格式"><el-select v-model="form.targetFormat"><el-option v-for="f in formats" :key="f" :label="f" :value="f" /></el-select></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" @click="handleSave">保存</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRoute } from 'vue-router'
import * as videoApi from '@/services/video.service'
import type { VideoFile, TranscodeTask } from '@shared/types'

const route = useRoute()
const loading = ref(false)
const detail = reactive<Partial<VideoFile>>({})
const tasks = ref<TranscodeTask[]>([])
const dialogVisible = ref(false)
const form = reactive({ targetFormat: 'mp4' })
const formats = ['mp4', 'avi', 'mov', 'mkv', 'webm']

function statusText(s: number | undefined) { return ['待转码','转码中','已完成','失败'][s ?? 0]||'未知' }
function taskStatusType(s: number) { return ['info','warning','success','danger'][s]||'info' }
function taskStatusText(s: number) { return ['排队中','转码中','已完成','失败'][s]||'未知' }

async function fetchDetail() {
  loading.value = true
  try {
    const vid = route.params.id as string
    const d = await videoApi.fetchVideoDetail(vid)
    Object.assign(detail, d)
    const t = await videoApi.fetchTranscodeTasks(vid)
    tasks.value = t
  } catch { } finally { loading.value = false }
}
fetchDetail()

async function handleAdd() { form.targetFormat = 'mp4'; dialogVisible.value = true }
async function handleSave() {
  await videoApi.createTranscodeTask({
    fileId: route.params.id as string,
    targetFormat: form.targetFormat,
    outputPath: '',
  })
  ElMessage.success('创建成功'); dialogVisible.value = false; fetchDetail()
}
</script>
