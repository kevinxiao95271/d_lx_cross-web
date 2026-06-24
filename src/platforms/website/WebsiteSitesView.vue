<template>
  <div>
    <div class="toolbar"><h3>网站管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">创建网站</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="siteName" label="网站名称" min-width="150" />
      <el-table-column prop="domain" label="域名" min-width="180" />
      <el-table-column prop="themeName" label="主题" width="120" />
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }"><el-tag :type="row.status===1?'success':'info'" size="small">{{ row.status===1?'已发布':'草稿' }}</el-tag></template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="$router.push(`/website/sites/${row.id}/pages`)">页面</el-button>
          <el-button link type="success" size="small" @click="$router.push(`/website/sites/${row.id}/articles`)">文章</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
    <el-dialog v-model="dialogVisible" title="创建网站" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="网站名称"><el-input v-model="form.siteName" /></el-form-item>
        <el-form-item label="域名"><el-input v-model="form.domain" /></el-form-item>
        <el-form-item label="主题"><el-select v-model="form.themeId" style="width:100%"><el-option v-for="t in themes" :key="t.id" :label="t.themeName" :value="t.id" /></el-select></el-form-item>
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
const form = reactive<Record<string, any>>({})
const themes = ref<any[]>([])

async function fetchList() { loading.value = true; try { const data = await http.get(`/api/website/site/page?page=${page.value}&size=10`); list.value = data.list; total.value = data.total } catch { } finally { loading.value = false } }
async function loadThemes() { const data = await http.get('/api/website/theme/list'); themes.value = data || [] }
fetchList(); loadThemes()

function handleAdd() { form.siteName = ''; dialogVisible.value = true }
async function handleSave() { await http.post('/api/website/site', form); ElMessage.success('创建成功'); dialogVisible.value = false; fetchList() }
async function handleDelete(row: any) { await http.delete(`/api/website/site/${row.id}`); ElMessage.success('删除成功'); fetchList() }
</script>
