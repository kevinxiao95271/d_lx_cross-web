<template>
  <div>
    <div class="toolbar"><h3>文章管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增文章</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="title" label="文章标题" min-width="200" />
      <el-table-column prop="siteName" label="所属网站" width="120" />
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }"><el-tag :type="(row as WebsiteArticle).status===1?'success':'info'" size="small">{{ (row as WebsiteArticle).status===1?'已发布':'草稿' }}</el-tag></template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="170" />
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="{ row }"><el-popconfirm title="确定删除?" @confirm="handleDelete(row as WebsiteArticle)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm></template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="page" :total="total" layout="total, prev, pager, next" @current-change="fetchList" style="margin-top:16px;justify-content:flex-end" />
    <el-dialog v-model="dialogVisible" title="新增文章" width="600px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="文章标题"><el-input v-model="form.title" /></el-form-item>
        <el-form-item label="所属网站"><el-select v-model="form.siteId" style="width:100%"><el-option v-for="s in sites" :key="s.id" :label="s.siteName" :value="s.id" /></el-select></el-form-item>
        <el-form-item label="内容"><el-input v-model="form.content" type="textarea" :rows="4" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" @click="handleSave">保存</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import * as wsApi from '@/services/website.service'
import type { WebsiteArticle, WebsiteSite } from '@shared/types'

const loading = ref(false)
const list = ref<WebsiteArticle[]>([])
const total = ref(0)
const page = ref(1)
const dialogVisible = ref(false)
const form = reactive<{ title: string; siteId?: number; content?: string }>({ title: '' })
const sites = ref<WebsiteSite[]>([])

async function fetchList() {
  loading.value = true
  try {
    const data = await wsApi.fetchWebsiteArticles(page.value)
    list.value = data.list; total.value = data.total
  } catch { } finally { loading.value = false }
}
async function loadSites() { const d = await wsApi.fetchWebsiteSitesAll(); sites.value = d.list }
fetchList(); loadSites()

function handleAdd() { form.title = ''; form.siteId = undefined; form.content = ''; dialogVisible.value = true }
async function handleSave() {
  await wsApi.createWebsiteArticle(form)
  ElMessage.success('创建成功'); dialogVisible.value = false; fetchList()
}
async function handleDelete(row: WebsiteArticle) {
  await wsApi.deleteWebsiteArticle(row.id)
  ElMessage.success('删除成功'); fetchList()
}
</script>
