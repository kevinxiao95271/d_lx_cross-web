/** 表单验证规则集合 */

// 必填
export const required = { required: true, message: '此项为必填', trigger: 'blur' }
export const requiredSelect = { required: true, message: '请选择', trigger: 'change' }

// 最小长度
export function minLen(n: number) {
  return { min: n, message: `长度不能少于${n}个字符`, trigger: 'blur' }
}

// 最大长度
export function maxLen(n: number) {
  return { max: n, message: `长度不能超过${n}个字符`, trigger: 'blur' }
}

// 手机号
export const phone = {
  pattern: /^1[3-9]\d{9}$/,
  message: '请输入正确的手机号',
  trigger: 'blur',
}

// 邮箱
export const email = {
  type: 'email' as const,
  message: '请输入正确的邮箱地址',
  trigger: 'blur',
}

// 金额
export const amount = {
  pattern: /^\d+(\.\d{1,2})?$/,
  message: '请输入有效的金额',
  trigger: 'blur',
}

// 身份证
export const idCard = {
  pattern: /^[1-9]\d{5}(18|19|20)?\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/,
  message: '请输入正确的身份证号',
  trigger: 'blur',
}
