<template>
  <div class="not-found">
    <div class="content">
      <h1>404</h1>
      <p>页面未找到</p>
      <tiny-button type="primary" @click="goHome">返回首页</tiny-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button as TinyButton } from '@opentiny/vue'

const router = useRouter()

function goHome() {
  router.push('/dashboard')
}
</script>

<style scoped lang="scss">
.not-found {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f8fafc;

  .content {
    text-align: center;

    h1 {
      font-size: 120px;
      color: #667eea;
      margin-bottom: 20px;
    }

    p {
      font-size: 24px;
      color: #64748b;
      margin-bottom: 30px;
    }
  }
}
</style>
