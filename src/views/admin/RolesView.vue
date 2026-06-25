<template>
  <div class="admin-content">
    <div class="toolbar"><h3>角色管理</h3><div style="display:flex;gap:8px"><el-button :icon="RefreshRight" circle @click="fetchList" :loading="loading" /><el-button type="primary" @click="handleAdd">新增角色</el-button></div></div>
    <el-table :data="list" border stripe v-loading="loading">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="roleName" label="角色名称" min-width="120" />
      <el-table-column prop="roleKey" label="角色标识" width="140" />
      <el-table-column prop="roleSort" label="排序" width="80" />
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }"><el-tag :type="(row as Role).status === 1 ? 'success' : 'info'" size="small">{{ (row as Role).status === 1 ? '启用' : '停用' }}</el-tag></template>
      </el-table-column>
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="handleMenus(row as Role)">分配菜单</el-button>
          <el-button link size="small" @click="handleEdit(row as Role)">编辑</el-button>
          <el-popconfirm title="确定删除?" @confirm="handleDelete(row as Role)"><template #reference><el-button link type="danger" size="small">删除</el-button></template></el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" :title="editForm.id ? '编辑角色' : '新增角色'" width="500px">
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="角色名称"><el-input v-model="editForm.roleName" /></el-form-item>
        <el-form-item label="角色标识"><el-input v-model="editForm.roleKey" /></el-form-item>
        <el-form-item label="排序"><el-input-number v-model="editForm.roleSort" :min="0" /></el-form-item>
      </el-form>
      <template #footer><el-button @click="dialogVisible = false">取消</el-button><el-button type="primary" @click="handleSave" :loading="saving">保存</el-button></template>
    </el-dialog>

    <el-dialog v-model="menuVisible" title="分配菜单" width="500px">
      <el-tree ref="treeRef" :data="menuTree" show-checkbox node-key="id" :props="{ label: 'name', children: 'children' }" />
      <template #footer><el-button @click="menuVisible = false">取消</el-button><el-button type="primary" @click="handleSaveMenus">保存</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { RefreshRight } from '@element-plus/icons-vue'
import * as roleApi from '@/services/role.service'
import * as menuApi from '@/services/menu.service'
import type { Role, RoleForm, MenuNode } from '@shared/types'

const loading = ref(false)
const saving = ref(false)
const list = ref<Role[]>([])
const dialogVisible = ref(false)
const menuVisible = ref(false)
const menuTree = ref<MenuNode[]>([])
const treeRef = ref()
const currentRole = ref<Role>({} as Role)
const editForm = reactive<RoleForm>({ id: undefined, roleName: '', roleKey: '', roleSort: 99 })

async function fetchList() {
  loading.value = true
  try { list.value = await roleApi.fetchRoles() } catch { } finally { loading.value = false }
}
fetchList()

function handleAdd() {
  Object.assign(editForm, { id: undefined, roleName: '', roleKey: '', roleSort: 99 })
  dialogVisible.value = true
}
function handleEdit(row: Role) {
  Object.assign(editForm, { id: row.id, roleName: row.roleName, roleKey: row.roleKey, roleSort: row.roleSort })
  dialogVisible.value = true
}
async function handleSave() {
  saving.value = true
  try {
    if (editForm.id) {
      await roleApi.updateRole(editForm.id, editForm)
    } else {
      await roleApi.createRole(editForm)
    }
    ElMessage.success('保存成功'); dialogVisible.value = false; fetchList()
  } catch { } finally { saving.value = false }
}
async function handleDelete(row: Role) {
  await roleApi.deleteRole(row.id)
  ElMessage.success('删除成功'); fetchList()
}
async function handleMenus(row: Role) {
  currentRole.value = row
  const [tree, menus] = await Promise.all([
    menuApi.fetchMenuTree(),
    roleApi.fetchRoleMenus(row.id),
  ])
  menuTree.value = tree
  menuVisible.value = true
  await nextTick()
  treeRef.value?.setCheckedKeys(menus)
}
async function handleSaveMenus() {
  const ids = treeRef.value!.getCheckedKeys()
  await roleApi.saveRoleMenus(currentRole.value.id, ids)
  ElMessage.success('菜单分配成功'); menuVisible.value = false
}
</script>
