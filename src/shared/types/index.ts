// ===== 通用 =====

/** 统一API响应格式 */
export interface ApiResponse<T = unknown> {
  code: number
  msg: string
  data: T
}

/** 分页请求参数 */
export interface PageParams {
  page: number
  size: number
  [key: string]: unknown
}

/** 分页响应 - data.list / data.total */
export interface PaginatedData<T> {
  total: number
  page: number
  size: number
  list: T[]
}

/** 登录响应 */
export interface LoginResult {
  token: string
  userId: number
  username: string
  phone?: string | null
  email?: string | null
  userType?: string
  roles: string[]
  permissions: string[]
}

/** 用户信息 */
export interface UserInfo {
  userId: number
  username: string
  phone: string | null
  email: string | null
  realName: string | null
  nickname: string | null
  avatar: string | null
  userType: 'PERSONAL' | 'ENTERPRISE'
  gender: 0 | 1 | 2
  status: 0 | 1 | 2
  lastLoginTime: string | null
  roles: string[]
  permissions: string[]
}

/** 平台角色 */
export type Platform = 'admin' | 'code' | 'video' | 'biz' | 'website' | 'cert'

// ===== 菜单 =====

/** 菜单节点 */
export interface MenuNode {
  id: number
  parentId: number
  name: string
  type: 'M' | 'C' | 'B'
  perms: string | null
  path: string | null
  icon: string | null
  sort: number
  visible: number
  children: MenuNode[]
}

/** 菜单表单 */
export interface MenuForm {
  id?: number
  parentId: number
  name: string
  type: 'M' | 'C' | 'B'
  perms?: string
  path?: string
  icon?: string
  sort: number
  visible: number
}

// ===== 角色 =====

/** 角色 */
export interface Role {
  id: number
  roleName: string
  roleKey: string
  roleSort: number
  status: number
  createTime?: string
  updateTime?: string
}

/** 角色表单 */
export interface RoleForm {
  id?: number
  roleName: string
  roleKey: string
  roleSort: number
  status?: number
}

// ===== 用户 =====

/** 用户列表项 */
export interface User {
  id: number
  username: string
  nickname: string | null
  phone: string | null
  email: string | null
  userType: string
  status: number
  createTime?: string
}

/** 用户表单 */
export interface UserForm {
  id?: number
  nickname?: string
  status?: number
}

// ===== 合同 =====

export interface Contract {
  id: number
  contractNo: string
  contractName: string
  contractType: string
  partyA: string
  partyB: string
  amount: number
  signDate: string
  startDate: string
  endDate: string
  status: number
  approvalLevel: number
  currentLevel: number
  content: string
  attachmentIds: string | null
  createBy: number
  createTime: string
  updateTime: string
  deleted: number
}

export interface ContractForm {
  contractNo: string
  contractName: string
  partyA?: string
  partyB?: string
  contractType?: string
  amount: number
  signDate?: string
  startDate?: string
  endDate?: string
}

export interface ContractApprovalForm {
  contractId: number
  approvalLevel: number
  approverId: number
  status: number
  comment?: string
}

// ===== 业绩 =====

export interface Performance {
  id: number
  amount: number
  category: string
  performanceDate: string
  source: string
  createTime?: string
}

export interface PerformanceOverview {
  total: number
  monthTotal: number
  cnt: number
}

export interface TrendItem {
  label: string
  value: number
}

export interface DistributionItem {
  label: string
  name?: string
  value: number
}

// ===== 人员 =====

export interface Personnel {
  id: number
  name: string
  department: string
  position: string
  phone: string
  createTime?: string
}

// ===== 人员画像 =====

export interface PerformancePortrait {
  id: number
  personnelName: string
  periodLabel: string
  totalAmount: number
  orderCount: number
  avgAmount: number
}

// ===== 代码加密 =====

export interface CodeFile {
  id: number
  fileName: string
  fileSize: number
  encryptType: string
  status: number
  createTime?: string
}

export interface CodeFileForm {
  fileName: string
  fileContent?: string
}

// ===== 视频转码 =====

export interface VideoFile {
  id: number
  fileName: string
  fileSize: number
  duration?: number
  format: string
  originalFormat?: string
  status: number
  createTime?: string
}

export interface VideoFileForm {
  fileName: string
}

export interface TranscodeTask {
  id: number
  fileId: number
  targetFormat: string
  outputPath: string
  status: number
  createTime: string
}

export interface TranscodeForm {
  fileId: number | string
  targetFormat: string
  outputPath: string
}

// ===== AI建站 =====

export interface WebsiteSite {
  id: number
  siteName: string
  domain: string
  themeId?: number
  themeName?: string
  status: number
  createTime?: string
}

export interface WebsiteSiteForm {
  siteName: string
  domain: string
  themeId?: number
}

export interface WebsiteTheme {
  id: number
  themeName: string
  thumbnail?: string
}

export interface WebsiteArticle {
  id: number
  title: string
  siteId?: number
  siteName?: string
  content?: string
  status: number
  createTime?: string
}

export interface WebsiteArticleForm {
  title: string
  siteId?: number
  content?: string
}

export interface WebsitePage {
  id: number
  pageName: string
  siteId: number
  status: number
}

// ===== 证照云 =====

export interface CertRecord {
  id: number
  certName: string
  certNo: string
  certType: string
  holder: string
  issueDate: string
  expireDate: string
  createTime?: string
}

export interface CertRecordForm {
  certName: string
  certNo: string
  certType: string
  holder?: string
  issueDate?: string
  expireDate?: string
}

export interface CertType {
  id: number
  typeName: string
  typeCode: string
}

export interface CertAttachment {
  id: number
  certId: number
  fileName: string
  fileSize: number
}

// ===== API密钥 =====

export interface ApiKey {
  id: number
  appId: string
  appSecret: string
  appName: string
  status: number
  createTime?: string
}

export interface ApiKeyForm {
  id?: number
  appName: string
  status?: number
}

// ===== 文件 =====

export interface SysFile {
  id: number
  fileName: string
  fileType: string
  fileSize: number
  filePath?: string
  createTime?: string
}

// ===== 日志 =====

export interface LoginLog {
  id: number
  username: string
  ip: string
  status: number
  createTime: string
}

export interface OperLog {
  id: number
  username: string
  operation: string
  method: string
  ip: string
  createTime: string
}

// ===== 会员 =====

export interface MemberUser {
  id: number
  username: string
  packageName: string
  startTime: string
  endTime: string
}

export interface MemberPackage {
  id: number
  packageName: string
  price: number
  durationDays: number
  status: number
}

// ===== 仪表盘 =====

export interface DashboardStats {
  users: number
  files: number
  members: number
  keys: number
}
