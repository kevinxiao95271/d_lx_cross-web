<template>
  <div class="error-page">
    <h1>403</h1>
    <p>抱歉，您没有权限访问此页面</p>
    <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
  </div>
</template>
<style scoped>
.error-page { text-align: center; padding: 100px 0; }
.error-page h1 { font-size: 72px; color: #e6a23c; margin-bottom: 16px; }
.error-page p { color: #999; margin-bottom: 24px; }
</style>
