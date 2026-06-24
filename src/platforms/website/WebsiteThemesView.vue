<template>
  <div>
    <div class="toolbar"><h3>主题管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增主题</el-button></div></div>
    <el-row :gutter="16">
      <el-col :span="8" v-for="t in list" :key="t.id" style="margin-bottom:16px">
        <el-card shadow="hover">
          <template #header><div class="flex-between"><span>{{ t.themeName }}</span><el-tag size="small" :type="t.isPreset ? 'success' : ''">{{ t.isPreset ? '预设' : '自定义' }}</el-tag></div></template>
          <p>行业: {{ t.industry }}</p>
          <p>风格: {{ t.style }}</p>
          <p>色系: {{ t.colorScheme }}</p>
          <template #footer><el-button size="small" @click="handleEdit(t)">编辑</el-button><el-popconfirm title="确定删除?" @confirm="handleDelete(t)"><template #reference><el-button size="small" type="danger">删除</el-button></template></el-popconfirm></template>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import http from '@shared/api/request'

const list = ref<any[]>([])

async function fetchList() { try { const data = await http.get('/api/website/theme/list'); list.value = data || [] } catch { } }
fetchList()

function handleAdd() { ElMessage.info('请通过API添加主题') }
function handleEdit(t: any) { ElMessage.info(`编辑主题: ${t.themeName}`) }
async function handleDelete(t: any) { await http.delete(`/api/website/theme/${t.id}`); ElMessage.success('删除成功'); fetchList() }
</script>
