<template>
  <div class="admin-content">
    <div class="toolbar"><h3>角色管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增角色</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="roleName" label="角色名称" min-width="120" />
      <el-table-column prop="roleKey" label="角色标识" width="140" />
      <el-table-column prop="roleSort" label="排序" width="80" />
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">{{ row.status === 1 ? '启用' : '停用' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="handleMenus(row)">分配菜单</el-button>
          <el-button link size="small" @click="handleEdit(row)">编辑</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" :title="editForm.id ? '编辑角色' : '新增角色'" width="500px">
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="角色名称"><el-input v-model="editForm.roleName" /></el-form-item>
        <el-form-item label="角色标识"><el-input v-model="editForm.roleKey" /></el-form-item>
        <el-form-item label="排序"><el-input-number v-model="editForm.roleSort" :min="0" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave" :loading="saving">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="menuVisible" title="分配菜单" width="500px">
      <el-tree ref="treeRef" :data="menuTree" show-checkbox node-key="id" :props="{ label: 'name', children: 'children' }" />
      <template #footer>
        <el-button @click="menuVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveMenus">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import http from '@shared/api/request'

const loading = ref(false)
const saving = ref(false)
const list = ref<any[]>([])
const dialogVisible = ref(false)
const menuVisible = ref(false)
const menuTree = ref<any[]>([])
const treeRef = ref()
const currentRole = ref<any>({})
const editForm = reactive<Record<string, any>>({})

async function fetchList() {
  loading.value = true
  try {
    const data = await http.get('/api/sys/role/list')
    list.value = data || []
  } catch { } finally { loading.value = false }
}
fetchList()

function handleAdd() {
  Object.assign(editForm, { id: undefined, roleName: '', roleKey: '', roleSort: 99 })
  dialogVisible.value = true
}
function handleEdit(row: any) {
  Object.assign(editForm, { id: row.id, roleName: row.roleName, roleKey: row.roleKey, roleSort: row.roleSort })
  dialogVisible.value = true
}
async function handleSave() {
  saving.value = true
  try {
    if (editForm.id) {
      await http.put(`/api/sys/role/${editForm.id}`, editForm)
    } else {
      await http.post('/api/sys/role', editForm)
    }
    ElMessage.success('保存成功')
    dialogVisible.value = false
    fetchList()
  } catch { } finally { saving.value = false }
}
async function handleDelete(row: any) {
  await http.delete(`/api/sys/role/${row.id}`)
  ElMessage.success('删除成功')
  fetchList()
}
async function handleMenus(row: any) {
  currentRole.value = row
  const [{ data: t }, { data: m }] = await Promise.all([
    http.get('/api/sys/menu/tree'),
    http.get(`/api/sys/role/${row.id}/menus`),
  ])
  menuTree.value = t.data || []
  menuVisible.value = true
  await nextTick()
  treeRef.value?.setCheckedKeys(m.data || [])
}
async function handleSaveMenus() {
  const ids = treeRef.value!.getCheckedKeys()
  await http.post(`/api/sys/role/${currentRole.value.id}/menus`, ids)
  ElMessage.success('菜单分配成功')
  menuVisible.value = false
}
</script>
