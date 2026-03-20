<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppStore } from '@/stores/modules/app'

const appStore = useAppStore()

onMounted(() => {
  // 初始化主题
  appStore.setTheme(appStore.theme)
})
</script>

<style lang="scss">
/* Reset Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  width: 100%;
  height: 100%;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  background-color: #f8fafc;
  color: #0f172a;
  transition: background-color 200ms cubic-bezier(0.4, 0, 0.2, 1);
}

a {
  text-decoration: none;
  color: inherit;
}

ul,
ol {
  list-style: none;
}

button {
  cursor: pointer;
  border: none;
  outline: none;
  background: none;
}

input,
textarea,
select {
  outline: none;
  font-family: inherit;
}

/* Scrollbar Styles */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 0.5rem;
}

::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 0.5rem;
  transition: background 200ms cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    background: #94a3b8;
  }
}

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.fade-in {
  animation: fadeIn 300ms cubic-bezier(0.4, 0, 0.2, 1) ease-out;
}

.slide-in {
  animation: slideIn 300ms cubic-bezier(0.4, 0, 0.2, 1) ease-out;
}

#app {
  width: 100%;
  height: 100vh;
}
</style>
