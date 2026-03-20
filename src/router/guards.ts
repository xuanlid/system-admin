import type { Router } from 'vue-router'
import { useUserStore } from '@/stores/modules/user'

export function setupRouterGuards(router: Router) {
  router.beforeEach((to, from, next) => {
    const userStore = useUserStore()
    
    // 设置页面标题
    document.title = `${to.meta.title || ''} - Vue管理系统`
    
    // 检查是否需要登录
    if (to.meta.requiresAuth !== false && !userStore.token) {
      next({ name: 'Login', query: { redirect: to.fullPath } })
      return
    }
    
    // 已登录用户访问登录页，重定向到首页
    if (to.name === 'Login' && userStore.token) {
      next({ name: 'Dashboard' })
      return
    }
    
    // 检查权限
    if (to.meta.permission) {
      const hasPermission = userStore.hasPermission(to.meta.permission as string[])
      if (!hasPermission) {
        next({ name: 'NotFound' })
        return
      }
    }
    
    next()
  })
}
