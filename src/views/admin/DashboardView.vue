<template>
  <div class="dashboard">
    <h2 class="page-title">仪表盘</h2>
    <p class="page-subtitle">平台核心数据概览</p>

    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-icon users">
          <el-icon :size="22"><el-icon-user-filled /></el-icon>
        </div>
        <div class="stat-body">
          <div class="stat-value">{{ stats.users }}</div>
          <div class="stat-label">平台用户数</div>
        </div>
        <div class="stat-accent users"></div>
      </div>

      <div class="stat-card">
        <div class="stat-icon files">
          <el-icon :size="22"><el-icon-folder /></el-icon>
        </div>
        <div class="stat-body">
          <div class="stat-value">{{ stats.files }}</div>
          <div class="stat-label">文件数</div>
        </div>
        <div class="stat-accent files"></div>
      </div>

      <div class="stat-card">
        <div class="stat-icon members">
          <el-icon :size="22"><el-icon-star-filled /></el-icon>
        </div>
        <div class="stat-body">
          <div class="stat-value">{{ stats.members }}</div>
          <div class="stat-label">会员数</div>
        </div>
        <div class="stat-accent members"></div>
      </div>

      <div class="stat-card">
        <div class="stat-icon api">
          <el-icon :size="22"><el-icon-connection /></el-icon>
        </div>
        <div class="stat-body">
          <div class="stat-value">{{ stats.keys || 0 }}</div>
          <div class="stat-label">API密钥</div>
        </div>
        <div class="stat-accent api"></div>
      </div>
    </div>

    <div class="bottom-panels">
      <el-card class="panel" shadow="never">
        <template #header><div class="panel-header"><span>快捷入口</span></div></template>
        <div class="quick-links">
          <div class="quick-link" v-for="link in quickLinks" :key="link.path" @click="$router.push(link.path)">
            <div class="ql-icon" :style="{ background: link.color }">
              <el-icon :size="18"><component :is="link.icon" /></el-icon>
            </div>
            <span>{{ link.label }}</span>
          </div>
        </div>
      </el-card>

      <el-card class="panel" shadow="never">
        <template #header><div class="panel-header"><span>最近动态</span></div></template>
        <div class="activity-list">
          <div class="activity-item" v-for="(a, i) in activities" :key="i">
            <div class="act-dot"></div>
            <div class="act-content">
              <p class="act-title">{{ a.title }}</p>
              <p class="act-time">{{ a.time }}</p>
            </div>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import http from '@shared/api/request'

const stats = reactive<Record<string, number>>({ users: 0, files: 0, members: 0, keys: 0 })

const quickLinks = [
  { path: '/admin/users', label: '用户管理', icon: 'el-icon-user-filled', color: '#6366f1' },
  { path: '/admin/files', label: '文件管理', icon: 'el-icon-folder', color: '#f59e0b' },
  { path: '/admin/keys', label: 'API密钥', icon: 'el-icon-key', color: '#10b981' },
  { path: '/admin/members/users', label: '会员管理', icon: 'el-icon-star-filled', color: '#ec4899' },
]

const activities = [
  { title: '系统部署上线', time: '刚刚' },
  { title: '创建超级管理员账号', time: '1 小时前' },
  { title: '初始化平台配置', time: '2 小时前' },
]

onMounted(async () => {
  try {
    const [f, m, k] = await Promise.all([
      http.get('/api/sys/file/page?page=1&size=1'),
      http.get('/api/member/user/page?page=1&size=1'),
      http.get('/api/key/page?page=1&size=1'),
    ])
    stats.files = (f as any).total || 0
    stats.members = (m as any).total || 0
    stats.keys = (k as any).total || 0
    stats.users = 1
  } catch { }
})
</script>

<style scoped lang="scss">
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  font-size: 22px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 13px;
  color: #9ca3af;
  margin: 0 0 24px;
}

/* ===== Stat Cards ===== */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,.04), 0 1px 2px rgba(0,0,0,.02);
  transition: box-shadow .2s, transform .15s;
  cursor: default;

  &:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,.08);
    transform: translateY(-1px);
  }

  .stat-icon {
    width: 46px; height: 46px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    &.users  { background: #eef0ff; color: #6366f1; }
    &.files  { background: #fef3c7; color: #f59e0b; }
    &.members{ background: #fce7f3; color: #ec4899; }
    &.api    { background: #d1fae5; color: #10b981; }
  }

  .stat-body {
    flex: 1;
    min-width: 0;
  }

  .stat-value {
    font-size: 28px;
    font-weight: 700;
    color: #1f2937;
    line-height: 1.2;
    letter-spacing: -.5px;
  }

  .stat-label {
    font-size: 13px;
    color: #9ca3af;
    margin-top: 2px;
  }

  .stat-accent {
    position: absolute;
    right: 0; top: 0;
    width: 4px; height: 100%;
    border-radius: 0 12px 12px 0;
    opacity: .15;

    &.users  { background: #6366f1; }
    &.files  { background: #f59e0b; }
    &.members{ background: #ec4899; }
    &.api    { background: #10b981; }
  }
}

/* ===== Bottom Panels ===== */
.bottom-panels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.panel {
  border-radius: 12px;
  border: 1px solid #f0f0f0;
  box-shadow: 0 1px 3px rgba(0,0,0,.03);

  :deep(.el-card__header) {
    padding: 14px 20px;
    border-bottom: 1px solid #f5f5f5;
  }

  .panel-header {
    font-size: 14px;
    font-weight: 600;
    color: #374151;
  }
}

.quick-links {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 4px;

  .quick-link {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 13px;
    color: #4b5563;
    transition: background .15s;

    &:hover { background: #f9fafb; }

    .ql-icon {
      width: 34px; height: 34px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      flex-shrink: 0;
    }
  }
}

.activity-list {
  .activity-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 10px 4px;

    & + & { border-top: 1px solid #f5f5f5; }

    .act-dot {
      width: 8px; height: 8px;
      border-radius: 50%;
      background: #6366f1;
      margin-top: 6px;
      flex-shrink: 0;
      box-shadow: 0 0 0 3px rgba(99,102,241,.15);
    }

    .act-content {
      .act-title { font-size: 13px; color: #374151; margin: 0; }
      .act-time { font-size: 12px; color: #9ca3af; margin: 2px 0 0; }
    }
  }
}

@media (max-width: 900px) {
  .stat-cards { grid-template-columns: repeat(2, 1fr); }
  .bottom-panels { grid-template-columns: 1fr; }
}
</style>
