<template>
  <div class="admin-content">
    <div class="toolbar">
      <h3>用户管理</h3>
      <div style="display:flex;gap:8px">
        <el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" />
      </div>
    </div>
    <el-table :data="list" border stripe v-loading="loading" style="width:100%">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="username" label="用户名" min-width="120" />
      <el-table-column prop="nickname" label="昵称" min-width="120" />
      <el-table-column prop="phone" label="手机号" width="130" />
      <el-table-column prop="email" label="邮箱" min-width="160" />
      <el-table-column prop="userType" label="类型" width="80" />
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
            {{ row.status === 1 ? '正常' : row.status === 2 ? '待审核' : '冻结' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="140" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
          <el-popconfirm title="确定冻结/解冻?" @confirm="handleToggleStatus(row)">
            <template #reference>
              <el-button link :type="row.status === 1 ? 'warning' : 'success'" size="small">
                {{ row.status === 1 ? '冻结' : '解冻' }}
              </el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      v-model:current-page="page" v-model:page-size="size"
      :total="total" layout="total, prev, pager, next"
      @current-change="fetchList" style="margin-top:16px;justify-content:flex-end"
    />
    <el-dialog v-model="dialogVisible" :title="editForm.id ? '编辑用户' : ''" width="500px">
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="昵称"><el-input v-model="editForm.nickname" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import http from '@shared/api/request'
import type { PageParams } from '@shared/types'

const loading = ref(false)
const list = ref<any[]>([])
const total = ref(0)
const page = ref(1)
const size = ref(10)
const dialogVisible = ref(false)
const editForm = reactive<Record<string, any>>({})

async function fetchList() {
  loading.value = true
  try {
    const data = await http.get(`/api/sys/user/page?page=${page.value}&size=${size.value}`)
    list.value = data.list
    total.value = data.total
  } catch { } finally { loading.value = false }
}
fetchList()

function handleEdit(row: any) {
  Object.assign(editForm, { id: row.id, nickname: row.nickname || '' })
  dialogVisible.value = true
}

async function handleSave() {
  try {
    await http.put(`/api/sys/user/${editForm.id}`, { nickname: editForm.nickname })
    ElMessage.success('修改成功')
    dialogVisible.value = false
    fetchList()
  } catch { }
}

async function handleToggleStatus(row: any) {
  try {
    await http.put(`/api/sys/user/${row.id}`, { status: row.status === 1 ? 0 : 1 })
    ElMessage.success('操作成功')
    fetchList()
  } catch { }
}
</script>

<style scoped>
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
</style>
