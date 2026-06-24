<template>
  <div>
    <div class="toolbar"><h3>页面管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增页面</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="pageName" label="页面名称" min-width="160" />
      <el-table-column prop="slug" label="别名" width="140" />
      <el-table-column prop="sort" label="排序" width="80" />
      <el-table-column prop="status" label="状态" width="80"><template #default="{ row }"><el-tag :type="row.status===1?'success':'info'" size="small">{{ row.status===1?'显示':'隐藏' }}</el-tag></template></el-table-column>
      <el-table-column label="操作" width="140" fixed="right">
        <template #default="{ row }">
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" title="新增页面" width="400px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="页面名称"><el-input v-model="form.pageName" /></el-form-item>
        <el-form-item label="别名"><el-input v-model="form.slug" /></el-form-item>
        <el-form-item label="排序"><el-input-number v-model="form.sort" :min="0" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" @click="handleSave">保存</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import { useRoute } from 'vue-router'
import http from '@shared/api/request'

const route = useRoute()
const loading = ref(false)
const list = ref<any[]>([])
const dialogVisible = ref(false)
const form = reactive({ pageName: '', slug: '', sort: 0 })

async function fetchList() { loading.value = true; try { const data = await http.get(`/api/website/page/list?siteId=${route.params.id}`); list.value = data || [] } catch { } finally { loading.value = false } }
fetchList()

function handleAdd() { Object.assign(form, { pageName: '', slug: '', sort: 0 }); dialogVisible.value = true }
async function handleSave() { await http.post('/api/website/page', { siteId: Number(route.params.id), ...form }); ElMessage.success('创建成功'); dialogVisible.value = false; fetchList() }
async function handleDelete(row: any) { await http.delete(`/api/website/page/${row.id}`); ElMessage.success('删除成功'); fetchList() }
</script>
