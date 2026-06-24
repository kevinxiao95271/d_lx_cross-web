<template>
  <div class="admin-layout">
    <el-container>
      <el-aside :width="app.sidebarCollapsed ? '64px' : '230px'" class="admin-aside">
        <div class="logo" @click="$router.push('/admin/dashboard')">
          <div class="logo-icon">LX</div>
          <div v-show="!app.sidebarCollapsed" class="logo-text">链信管理平台</div>
        </div>
        <el-scrollbar>
          <el-menu
            :default-active="$route.path"
            :collapse="app.sidebarCollapsed"
            :collapse-transition="false"
            router
            class="sidebar-menu"
          >
            <el-menu-item index="/admin/dashboard">
              <el-icon><el-icon-data-analysis /></el-icon>
              <span>仪表盘</span>
            </el-menu-item>

            <el-sub-menu index="sub-sys">
              <template #title>
                <el-icon><el-icon-setting /></el-icon>
                <span>系统管理</span>
              </template>
              <el-menu-item index="/admin/users">用户管理</el-menu-item>
              <el-menu-item index="/admin/roles">角色管理</el-menu-item>
              <el-menu-item index="/admin/menus">菜单管理</el-menu-item>
              <el-menu-item index="/admin/files">文件管理</el-menu-item>
              <el-menu-item index="/admin/keys">API密钥</el-menu-item>
            </el-sub-menu>

            <el-sub-menu index="sub-member">
              <template #title>
                <el-icon><el-icon-user /></el-icon>
                <span>会员管理</span>
              </template>
              <el-menu-item index="/admin/members/packages">套餐管理</el-menu-item>
              <el-menu-item index="/admin/members/users">会员管理</el-menu-item>
            </el-sub-menu>

            <el-sub-menu index="sub-biz">
              <template #title>
                <el-icon><el-icon-suitcase /></el-icon>
                <span>业务管理</span>
              </template>
              <el-menu-item index="/admin/biz/dashboard">业绩看板</el-menu-item>
              <el-menu-item index="/admin/biz/contracts">合同管理</el-menu-item>
              <el-menu-item index="/admin/biz/personnel">人员管理</el-menu-item>
              <el-menu-item index="/admin/biz/performance">业绩管理</el-menu-item>
              <el-menu-item index="/admin/biz/portrait">人员画像</el-menu-item>
            </el-sub-menu>

            <el-sub-menu index="sub-platform">
              <template #title>
                <el-icon><el-icon-grid /></el-icon>
                <span>平台模块</span>
              </template>
              <el-menu-item index="/admin/code/files">
                <el-icon><el-icon-lock /></el-icon>代码加密
              </el-menu-item>
              <el-menu-item index="/admin/video/files">
                <el-icon><el-icon-video-camera /></el-icon>视频转码
              </el-menu-item>
              <el-menu-item index="/admin/website/sites">
                <el-icon><el-icon-monitor /></el-icon>AI建站
              </el-menu-item>
              <el-menu-item index="/admin/cert/records">
                <el-icon><el-icon-document /></el-icon>证照云
              </el-menu-item>
            </el-sub-menu>

            <el-sub-menu index="sub-logs">
              <template #title>
                <el-icon><el-icon-warning-filled /></el-icon>
                <span>日志管理</span>
              </template>
              <el-menu-item index="/admin/logs/security">安全日志</el-menu-item>
              <el-menu-item index="/admin/logs/operation">操作日志</el-menu-item>
            </el-sub-menu>

          </el-menu>
        </el-scrollbar>
        <div class="sidebar-footer" v-show="!app.sidebarCollapsed">v1.0.0</div>
      </el-aside>

      <el-container>
        <el-header class="admin-header">
          <div class="header-left">
            <div class="collapse-icon" @click="app.toggleSidebar()" :title="app.sidebarCollapsed ? '展开菜单' : '收起菜单'">
              <svg viewBox="0 0 24 24" :style="{ transform: app.sidebarCollapsed ? '' : 'rotate(180deg)' }">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="currentColor"/>
              </svg>
            </div>
            <div class="header-divider"></div>
            <span class="header-title">{{ $route.meta.title || '仪表盘' }}</span>
          </div>
          <div class="header-right">
            <el-dropdown trigger="click">
              <span class="user-info">
                <el-avatar :size="32" style="background:#6366f1;font-size:14px">{{ auth.username?.charAt(0)?.toUpperCase() }}</el-avatar>
                <span class="username">{{ auth.username }}</span>
                <el-icon class="arrow"><el-icon-arrow-down /></el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="$router.push('/user-center')"><el-icon><el-icon-user /></el-icon>个人中心</el-dropdown-item>
                  <el-dropdown-item divided @click="handleLogout"><el-icon><el-icon-switch-button /></el-icon>退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>
        <el-main class="admin-main">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@shared/stores/auth'
import { useAppStore } from '@shared/stores/app'

const auth = useAuthStore()
const app = useAppStore()

function handleLogout() { auth.logout() }
</script>

<style scoped lang="scss">
.admin-layout { height: 100vh; overflow: hidden; }

.admin-aside {
  background: linear-gradient(180deg, #1b1c25 0%, #232534 50%, #1b1c25 100%);
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  border-right: 1px solid rgba(255,255,255,.04);

  .logo {
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 0 16px;
    cursor: pointer;
    border-bottom: 1px solid rgba(255,255,255,.05);
    .logo-icon {
      width: 32px; height: 32px;
      background: linear-gradient(135deg, #6366f1, #818cf8);
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 800; font-size: 12px; color: #fff;
      flex-shrink: 0;
    }
    .logo-text { font-size: 15px; font-weight: 600; color: #e0e2e8; white-space: nowrap; }
  }
}

.sidebar-menu {
  border-right: none !important;
  background: transparent !important;
  padding: 6px 0;

  // Force dark on sub-menu inline area
  :deep(.el-menu--inline) {
    background: transparent !important;
  }

  // All menu items & sub-menu titles
  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    height: 42px; line-height: 42px;
    margin: 2px 8px; border-radius: 8px;
    color: rgba(255,255,255,.6); font-size: 13.5px;
    transition: all .15s;
    .el-icon { font-size: 17px; color: rgba(255,255,255,.45); }
    &:hover {
      background: rgba(255,255,255,.06); color: #e8eaee;
      .el-icon { color: rgba(255,255,255,.7); }
    }
  }

  // Active menu item
  :deep(.el-menu-item.is-active) {
    background: linear-gradient(135deg, rgba(99,102,241,.28), rgba(129,140,248,.12));
    color: #fff; font-weight: 500;
    .el-icon { color: #a5b4fc; }
  }

  // Sub-menu opened parent highlight
  :deep(.el-sub-menu.is-opened > .el-sub-menu__title) {
    color: #d0d4e4;
    .el-icon { color: rgba(255,255,255,.55); }
  }

  // Sub-menu child items
  :deep(.el-sub-menu .el-menu-item) {
    padding-left: 54px !important;
    height: 38px; line-height: 38px;
    font-size: 13px; color: rgba(255,255,255,.5);
    // Force dark sub-item backgrounds
    background: transparent !important;
    &:hover { color: #d0d4dc; }
    &.is-active {
      color: #c7d2fe; background: rgba(99,102,241,.15) !important; font-weight: 500;
    }
  }

  // Collapse mode
  :deep(.el-menu--collapse) {
    .el-sub-menu__title { justify-content: center; padding: 0 !important; }
    .el-menu-item { justify-content: center; padding: 0 !important; }
    .el-sub-menu__icon-arrow { display: none; }
  }
}

// Override Element Plus sub-menu white popup & inline area globally
:deep(.el-popper.is-dark) { display: none; }

.sidebar-footer {
  margin-top: auto;
  padding: 10px 16px;
  font-size: 11px; color: rgba(255,255,255,.12); text-align: center;
}

/* ===== Header ===== */
.admin-header {
  background: #fff;
  display: flex; align-items: center; justify-content: space-between;
  height: 56px; padding: 0 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,.05);
  z-index: 10;

  .header-left {
    display: flex; align-items: center; gap: 14px;

    .collapse-icon {
      width: 34px; height: 34px;
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      color: #555;
      background: #f5f5f5;
      transition: all .15s;
      svg { width: 18px; height: 18px; transition: transform .25s; }
      &:hover { background: #e8e8ee; color: #333; }
    }

    .header-divider {
      width: 1px; height: 22px; background: #e5e7eb;
    }

    .header-title {
      font-size: 15px; font-weight: 600; color: #1f2937;
    }
  }

  .header-right {
    .user-info {
      display: flex; align-items: center; gap: 8px; cursor: pointer;
      .username { font-size: 13.5px; color: #374151; }
      .arrow { font-size: 12px; color: #999; }
    }
  }
}

.admin-main {
  background: #f0f2f5;
  height: calc(100vh - 56px);
  overflow-y: auto; padding: 20px;
}
</style>

<style lang="scss">
/* 全局覆盖 Element Plus 侧边栏子菜单弹出层白色背景 */
.admin-aside .el-sub-menu .el-menu,
.el-popper.is-light .el-menu {
  background: linear-gradient(180deg, #1b1c25 0%, #232534 50%, #1b1c25 100%) !important;
  border: 1px solid rgba(255,255,255,.06) !important;
  border-radius: 8px !important;
  box-shadow: 0 8px 30px rgba(0,0,0,.4) !important;
}
.el-popper.is-light .el-menu .el-menu-item {
  background: transparent !important;
  color: rgba(255,255,255,.55) !important;
  height: 40px; line-height: 40px;
  font-size: 13px;
  &:hover {
    background: rgba(255,255,255,.06) !important;
    color: #d0d4dc !important;
  }
}
</style>
