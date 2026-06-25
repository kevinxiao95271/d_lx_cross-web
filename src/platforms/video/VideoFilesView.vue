<template>
  <div>
    <div class="toolbar"><h3>视频管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增视频</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="fileName" label="文件名" min-width="180" />
      <el-table-column prop="fileSize" label="大小" width="100" />
      <el-table-column prop="format" label="格式" width="80" />
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }"><el-tag :type="(row as VideoFile).status===1?'success':'info'" size="small">{{ (row as VideoFile).status===1?'已完成':'未转码' }}</el-tag></template>
      </el-table-column>
      <el-table-column label="操作" width="140" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="$router.push(`/video/files/${(row as VideoFile).id}`)">转码</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row as VideoFile)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
    <el-dialog v-model="dialogVisible" title="新增视频" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="文件名"><el-input v-model="form.fileName" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" @click="handleSave">保存</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import * as videoApi from '@/services/video.service'
import type { VideoFile } from '@shared/types'

const loading = ref(false)
const list = ref<VideoFile[]>([])
const total = ref(0)
const page = ref(1)
const dialogVisible = ref(false)
const form = reactive({ fileName: '' })

async function fetchList() {
  loading.value = true
  try {
    const data = await videoApi.fetchVideoFiles(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()

function handleAdd() { form.fileName = ''; dialogVisible.value = true }
async function handleSave() {
  await videoApi.createVideoFile(form)
  ElMessage.success('创建成功'); dialogVisible.value = false; fetchList()
}
async function handleDelete(row: VideoFile) {
  await videoApi.deleteVideoFile(row.id)
  ElMessage.success('删除成功'); fetchList()
}
</script>
