<template>
  <div class="user-center">
    <h3>个人中心</h3>
    <el-card>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="用户名">{{ auth.username }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ auth.roles.join(', ') || '-' }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ auth.userInfo?.phone || '-' }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ auth.userInfo?.email || '-' }}</el-descriptions-item>
        <el-descriptions-item label="真实姓名">{{ auth.userInfo?.realName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="用户类型">{{ auth.userInfo?.userType || '-' }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="auth.userInfo?.status === 1 ? 'success' : 'danger'">
            {{ auth.userInfo?.status === 1 ? '正常' : '冻结' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="最后登录">{{ auth.userInfo?.lastLoginTime || '-' }}</el-descriptions-item>
      </el-descriptions>
      <div style="margin-top:20px">
        <el-button type="primary" @click="dialogVisible = true">修改密码</el-button>
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" title="修改密码" width="400px">
      <el-form :model="pwForm" :rules="pwRules" ref="pwFormRef" label-width="80px">
        <el-form-item label="旧密码" prop="oldPassword">
          <el-input v-model="pwForm.oldPassword" type="password" show-password />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input v-model="pwForm.newPassword" type="password" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="pwLoading" @click="handleChangePw">确认修改</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useAuthStore } from '@shared/stores/auth'
import http from '@shared/api/request'
import type { FormInstance, FormRules } from 'element-plus'

const auth = useAuthStore()
const dialogVisible = ref(false)
const pwLoading = ref(false)
const pwFormRef = ref<FormInstance>()
const pwForm = reactive({ oldPassword: '', newPassword: '' })
const pwRules: FormRules = {
  oldPassword: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
  newPassword: [{ required: true, pattern: /^(?=.*[a-zA-Z])(?=.*\d).{8,16}$/, message: '8-16位字母+数字', trigger: 'blur' }],
}

async function handleChangePw() {
  const valid = await pwFormRef.value?.validate().catch(() => false)
  if (!valid) return
  pwLoading.value = true
  try {
    await http.put(`/api/sys/user/${auth.userId}/password`, pwForm)
    ElMessage.success('密码修改成功')
    dialogVisible.value = false
    pwForm.oldPassword = ''
    pwForm.newPassword = ''
  } catch { } finally { pwLoading.value = false }
}
</script>

<style scoped>
.user-center { max-width: 800px; margin: 0 auto; padding: 20px; }
.user-center h3 { margin-bottom: 16px; }
</style>
