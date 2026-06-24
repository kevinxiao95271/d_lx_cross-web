<template>
  <div class="business-layout">
    <el-header class="biz-header">
      <div class="header-content">
        <div class="logo" @click="$router.push('/')">链信</div>
        <el-menu mode="horizontal" :default-active="$route.path" router>
          <el-menu-item index="/code/files">代码加密</el-menu-item>
          <el-menu-item index="/video/files">视频转码</el-menu-item>
          <el-menu-item index="/biz/dashboard">业务管理</el-menu-item>
          <el-menu-item index="/website/sites">AI建站</el-menu-item>
          <el-menu-item index="/cert/records">证照云</el-menu-item>
          <el-menu-item index="/admin/dashboard">管理端</el-menu-item>
        </el-menu>
        <div class="header-right">
          <el-dropdown>
            <span class="user-info">{{ auth.username }}</span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="$router.push('/user-center')">个人中心</el-dropdown-item>
                <el-dropdown-item divided @click="auth.logout()">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </el-header>
    <el-main class="biz-main">
      <router-view />
    </el-main>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@shared/stores/auth'
const auth = useAuthStore()
</script>

<style scoped lang="scss">
.business-layout {
  min-height: 100vh;
  .biz-header {
    background: #fff;
    box-shadow: 0 1px 4px rgba(0,0,0,0.08);
    padding: 0;
    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      height: 56px;
      .logo {
        font-size: 20px;
        font-weight: bold;
        color: #409eff;
        margin-right: 24px;
        cursor: pointer;
      }
      :deep(.el-menu) {
        border-bottom: none;
        flex: 1;
      }
      .header-right {
        margin-left: auto;
        .user-info {
          cursor: pointer;
          color: #333;
        }
      }
    }
  }
  .biz-main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
    min-height: calc(100vh - 56px);
  }
}
</style>
