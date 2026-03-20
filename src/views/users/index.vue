<template>
  <div class="users-page">
    <div class="page-title">
      <span>用户管理</span>
      <tiny-button type="primary" @click="handleAdd">
        ➕ 添加用户
      </tiny-button>
    </div>
    
    <div class="card">
      <div class="card-header">
        <div class="card-title">用户列表</div>
        <tiny-input
          v-model="searchKeyword"
          placeholder="搜索用户..."
          style="width: 200px"
          @change="handleSearch"
        />
      </div>
      
      <!-- 使用配置式 Grid -->
      <tiny-grid
        :data="tableData"
        :columns="columns"
        :loading="loading"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button as TinyButton, Grid as TinyGrid, Input as TinyInput, Tag as TinyTag, Modal } from '@opentiny/vue'
import { h } from 'vue'
import type { UserInfo } from '@/types/user'

const searchKeyword = ref('')
const loading = ref(false)

const tableData = ref<UserInfo[]>([
  { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: 'active' },
  { id: 2, name: '李四', email: 'lisi@example.com', role: '编辑', status: 'active' },
  { id: 3, name: '王五', email: 'wangwu@example.com', role: '用户', status: 'inactive' },
  { id: 4, name: '赵六', email: 'zhaoliu@example.com', role: '用户', status: 'active' },
  { id: 5, name: '钱七', email: 'qianqi@example.com', role: '编辑', status: 'active' }
])

const columns = [
  { type: 'index', title: '序号', width: 60 },
  { field: 'id', title: 'ID', width: 80 },
  { field: 'name', title: '用户名', width: 120 },
  { field: 'email', title: '邮箱', width: 200 },
  { field: 'role', title: '角色', width: 100 }
]

function handleAdd() {
  Modal.message({ message: '添加用户功能', status: 'info' })
}

function handleEdit(user: UserInfo) {
  Modal.message({ message: `编辑用户: ${user.name}`, status: 'info' })
}

function handleDelete(user: UserInfo) {
  Modal.confirm({
    message: `确定删除用户 ${user.name} 吗？`,
    title: '确认删除'
  }).then(() => {
    Modal.message({ message: '删除成功', status: 'success' })
  })
}

function handleSearch() {
  Modal.message({ message: `搜索: ${searchKeyword.value}`, status: 'info' })
}
</script>

<style scoped lang="scss">
.page-title {
  margin-bottom: 24px;
  font-size: 28px;
  font-weight: 700;
  color: #0f172a;
  display: flex;
  justify-content: space-between;
  align-items: center;
  letter-spacing: -0.02em;
  
  span {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.card {
  background-color: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  padding: 24px;
  margin-bottom: 24px;
  border: 1px solid #f1f5f9;
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    transform: translateY(-2px);
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 2px solid #f1f5f9;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &::before {
    content: '';
    width: 4px;
    height: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 2px;
  }
}
</style>
