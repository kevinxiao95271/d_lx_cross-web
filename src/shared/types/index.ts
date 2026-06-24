/** 统一响应格式 */
export interface ApiResponse<T = unknown> {
  code: number
  msg: string
  data: T
}

/** 分页数据 */
export interface PaginatedData<T> {
  total: number
  current: number
  size: number
  records: T[]
}

/** 分页请求参数 */
export interface PageParams {
  page: number
  size: number
  [key: string]: unknown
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

/** 登录响应 */
export interface LoginResult {
  token: string
  userId: number
  username: string
  roles: string[]
  permissions: string[]
}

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
