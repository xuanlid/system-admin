<template>
  <aside class="sidebar" :class="{ collapsed: !appStore.sidebarOpened }">
    <div class="menu-container">
      <div
        v-for="item in menuItems"
        :key="item.path"
        class="menu-item"
        :class="{ active: isActive(item.path) }"
        @click="handleMenuClick(item.path)"
      >
        <div class="menu-icon">{{ item.icon }}</div>
        <span v-show="appStore.sidebarOpened" class="menu-title">{{ item.title }}</span>
        <div v-if="isActive(item.path)" class="active-indicator"></div>
      </div>
    </div>
    
    <div class="sidebar-footer">
      <div class="toggle-btn" @click="appStore.toggleSidebar">
        <span>{{ appStore.sidebarOpened ? '◀' : '▶' }}</span>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/modules/app'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()

const menuItems = [
  { path: '/dashboard', title: '仪表盘', icon: '📊' },
  { path: '/users', title: '用户管理', icon: '👥' },
  { path: '/analytics', title: '数据统计', icon: '📈' },
  { path: '/products', title: '产品管理', icon: '📦' },
  { path: '/settings', title: '系统设置', icon: '⚙️' }
]

function isActive(path: string) {
  return route.path === path
}

function handleMenuClick(path: string) {
  router.push(path)
}
</script>

<style scoped lang="scss">
.sidebar {
  width: 260px;
  background: #ffffff;
  border-right: 1px solid #f1f5f9;
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  &.collapsed {
    width: 80px;

    .menu-title {
      opacity: 0;
      width: 0;
    }
    
    .menu-item {
      justify-content: center;
    }
  }
}

.menu-container {
  flex: 1;
  padding: 20px 12px;
  overflow-y: auto;
  overflow-x: hidden;
}

.menu-item {
  position: relative;
  padding: 14px 16px;
  margin-bottom: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  border-radius: 0.75rem;
  color: #64748b;
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
  user-select: none;

  &:hover {
    background: #f1f5f9;
    color: #0f172a;
    transform: translateX(4px);
    
    .menu-icon {
      transform: scale(1.1);
    }
  }

  &.active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    
    .menu-icon {
      transform: scale(1.15);
    }
    
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 4px;
      height: 60%;
      background: white;
      border-radius: 0 4px 4px 0;
    }
  }
}

.menu-icon {
  font-size: 22px;
  min-width: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1);
}

.menu-title {
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: -0.01em;
}

.active-indicator {
  position: absolute;
  right: 12px;
  width: 6px;
  height: 6px;
  background: white;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid #f1f5f9;
}

.toggle-btn {
  width: 100%;
  padding: 12px;
  background: #f1f5f9;
  border-radius: 0.75rem;
  text-align: center;
  cursor: pointer;
  color: #64748b;
  font-size: 16px;
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    transform: scale(1.05);
  }
  
  span {
    display: inline-block;
    transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  &:hover span {
    transform: translateX(2px);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(0.8);
  }
}
</style>
