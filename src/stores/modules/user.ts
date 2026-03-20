import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo } from '@/types/user'
import { getStorage, setStorage, removeStorage } from '@/utils/storage'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>(getStorage('token') || '')
  const userInfo = ref<UserInfo | null>(null)
  const permissions = ref<string[]>([])

  const isLoggedIn = computed(() => !!token.value)

  async function login(username: string, password: string) {
    // 模拟登录
    const mockToken = 'mock-token-' + Date.now()
    token.value = mockToken
    setStorage('token', mockToken)
    
    // 模拟用户信息
    userInfo.value = {
      id: 1,
      name: '管理员',
      email: 'admin@example.com',
      role: '管理员',
      status: 'active'
    }
    permissions.value = ['admin', 'user', 'editor']
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    permissions.value = []
    removeStorage('token')
  }

  function hasPermission(requiredPermissions: string[]) {
    return requiredPermissions.some(p => permissions.value.includes(p))
  }

  return {
    token,
    userInfo,
    permissions,
    isLoggedIn,
    login,
    logout,
    hasPermission
  }
})
