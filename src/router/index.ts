import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@shared/stores/auth'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/LoginView.vue'),
    meta: { title: '登录', noAuth: true },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/login/RegisterView.vue'),
    meta: { title: '注册', noAuth: true },
  },
  // ===== 管理端 =====
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, platform: 'admin' },
    redirect: '/admin/dashboard',
    children: [
      { path: 'dashboard', name: 'AdminDashboard', component: () => import('@/views/admin/DashboardView.vue'), meta: { title: '仪表盘' } },
      { path: 'users', name: 'AdminUsers', component: () => import('@/views/admin/UsersView.vue'), meta: { title: '用户管理' } },
      { path: 'roles', name: 'AdminRoles', component: () => import('@/views/admin/RolesView.vue'), meta: { title: '角色管理' } },
      { path: 'menus', name: 'AdminMenus', component: () => import('@/views/admin/MenusView.vue'), meta: { title: '菜单管理' } },
      { path: 'files', name: 'AdminFiles', component: () => import('@/views/admin/FilesView.vue'), meta: { title: '文件管理' } },
      { path: 'members/packages', name: 'AdminMemberPackages', component: () => import('@/views/admin/MemberPackagesView.vue'), meta: { title: '会员套餐' } },
      { path: 'members/users', name: 'AdminMemberUsers', component: () => import('@/views/admin/MemberUsersView.vue'), meta: { title: '会员管理' } },
      { path: 'keys', name: 'AdminKeys', component: () => import('@/views/admin/KeysView.vue'), meta: { title: 'API密钥' } },
      { path: 'logs/security', name: 'AdminSecurityLogs', component: () => import('@/views/admin/LogsSecurityView.vue'), meta: { title: '安全日志' } },
      { path: 'logs/operation', name: 'AdminOperLogs', component: () => import('@/views/admin/LogsOperationView.vue'), meta: { title: '操作日志' } },
      // 平台模块（复用AdminLayout）
      { path: 'biz/dashboard', name: 'AdminBizDashboard', component: () => import('@/platforms/biz/BizDashboardView.vue'), meta: { title: '业绩看板' } },
      { path: 'biz/contracts', name: 'AdminBizContracts', component: () => import('@/platforms/biz/BizContractsView.vue'), meta: { title: '合同管理' } },
      { path: 'biz/personnel', name: 'AdminBizPersonnel', component: () => import('@/platforms/biz/BizPersonnelView.vue'), meta: { title: '人员管理' } },
      { path: 'biz/performance', name: 'AdminBizPerformance', component: () => import('@/platforms/biz/BizPerformanceView.vue'), meta: { title: '业绩管理' } },
      { path: 'biz/portrait', name: 'AdminBizPortrait', component: () => import('@/platforms/biz/BizPortraitView.vue'), meta: { title: '人员画像' } },
      { path: 'code/files', name: 'AdminCodeFiles', component: () => import('@/platforms/code/CodeFilesView.vue'), meta: { title: '代码加密' } },
      { path: 'video/files', name: 'AdminVideoFiles', component: () => import('@/platforms/video/VideoFilesView.vue'), meta: { title: '视频转码' } },
      { path: 'website/sites', name: 'AdminWebsiteSites', component: () => import('@/platforms/website/WebsiteSitesView.vue'), meta: { title: 'AI建站' } },
      { path: 'cert/records', name: 'AdminCertRecords', component: () => import('@/platforms/cert/CertRecordsView.vue'), meta: { title: '证照云' } },
    ],
  },
  // ===== 平台1: 代码安全加密 =====
  {
    path: '/code',
    component: () => import('@/layouts/BusinessLayout.vue'),
    meta: { requiresAuth: true, platform: 'code' },
    redirect: '/code/files',
    children: [
      { path: 'files', name: 'CodeFiles', component: () => import('@/platforms/code/CodeFilesView.vue'), meta: { title: '代码管理' } },
      { path: 'files/:id/encrypt', name: 'CodeEncrypt', component: () => import('@/platforms/code/CodeEncryptView.vue'), meta: { title: '代码加密' } },
    ],
  },
  // ===== 平台2: 视频转码 =====
  {
    path: '/video',
    component: () => import('@/layouts/BusinessLayout.vue'),
    meta: { requiresAuth: true, platform: 'video' },
    redirect: '/video/files',
    children: [
      { path: 'files', name: 'VideoFiles', component: () => import('@/platforms/video/VideoFilesView.vue'), meta: { title: '视频管理' } },
      { path: 'files/:id/transcode', name: 'VideoTranscode', component: () => import('@/platforms/video/VideoTranscodeView.vue'), meta: { title: '视频转码' } },
    ],
  },
  // ===== 平台3: 业务管理 =====
  {
    path: '/biz',
    component: () => import('@/layouts/BusinessLayout.vue'),
    meta: { requiresAuth: true, platform: 'biz' },
    redirect: '/biz/dashboard',
    children: [
      { path: 'dashboard', name: 'BizDashboard', component: () => import('@/platforms/biz/BizDashboardView.vue'), meta: { title: '业绩看板' } },
      { path: 'contracts', name: 'BizContracts', component: () => import('@/platforms/biz/BizContractsView.vue'), meta: { title: '合同管理' } },
      { path: 'contracts/:id', name: 'BizContractDetail', component: () => import('@/platforms/biz/BizContractDetailView.vue'), meta: { title: '合同详情' } },
      { path: 'personnel', name: 'BizPersonnel', component: () => import('@/platforms/biz/BizPersonnelView.vue'), meta: { title: '人员管理' } },
      { path: 'performance', name: 'BizPerformance', component: () => import('@/platforms/biz/BizPerformanceView.vue'), meta: { title: '业绩管理' } },
      { path: 'portrait', name: 'BizPortrait', component: () => import('@/platforms/biz/BizPortraitView.vue'), meta: { title: '人员画像' } },
    ],
  },
  // ===== 平台4: AI建站 =====
  {
    path: '/website',
    component: () => import('@/layouts/BusinessLayout.vue'),
    meta: { requiresAuth: true, platform: 'website' },
    redirect: '/website/sites',
    children: [
      { path: 'sites', name: 'WebsiteSites', component: () => import('@/platforms/website/WebsiteSitesView.vue'), meta: { title: '网站管理' } },
      { path: 'sites/:id/pages', name: 'WebsitePages', component: () => import('@/platforms/website/WebsitePagesView.vue'), meta: { title: '页面管理' } },
      { path: 'themes', name: 'WebsiteThemes', component: () => import('@/platforms/website/WebsiteThemesView.vue'), meta: { title: '主题管理' } },
      { path: 'articles', name: 'WebsiteArticles', component: () => import('@/platforms/website/WebsiteArticlesView.vue'), meta: { title: '文章管理' } },
    ],
  },
  // ===== 平台5: AIGC证照 =====
  {
    path: '/cert',
    component: () => import('@/layouts/BusinessLayout.vue'),
    meta: { requiresAuth: true, platform: 'cert' },
    redirect: '/cert/records',
    children: [
      { path: 'records', name: 'CertRecords', component: () => import('@/platforms/cert/CertRecordsView.vue'), meta: { title: '证照管理' } },
      { path: 'types', name: 'CertTypes', component: () => import('@/platforms/cert/CertTypesView.vue'), meta: { title: '证照类型' } },
    ],
  },
  {
    path: '/user-center',
    name: 'UserCenter',
    component: () => import('@/views/user/UserCenterView.vue'),
    meta: { requiresAuth: true, title: '个人中心' },
  },
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/views/error/ForbiddenView.vue'),
    meta: { title: '403' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/NotFoundView.vue'),
    meta: { title: '404' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

// 路由守卫
router.beforeEach(async (to, _from, next) => {
  document.title = `${to.meta.title || '链信'} - 链信多平台智能系统`
  const auth = useAuthStore()
  if (to.meta.noAuth) {
    if (auth.isLoggedIn && to.name === 'Login') {
      return next('/admin/dashboard')
    }
    return next()
  }
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }
  next()
})

export default router
