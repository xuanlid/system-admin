<template>
  <div class="products-page">
    <div class="page-title">
      <span>产品管理</span>
      <tiny-button type="primary" @click="handleAdd">
        ➕ 添加产品
      </tiny-button>
    </div>
    
    <div class="card">
      <div class="card-header">
        <div class="card-title">产品列表</div>
        <div class="search-bar">
          <tiny-select v-model="category" placeholder="所有分类" style="width: 150px; margin-right: 10px">
            <tiny-option label="所有分类" value="" />
            <tiny-option label="电子产品" value="electronics" />
            <tiny-option label="家居用品" value="home" />
            <tiny-option label="服装" value="clothing" />
          </tiny-select>
          <tiny-input v-model="searchKeyword" placeholder="搜索产品..." style="width: 200px" />
        </div>
      </div>
      
      <tiny-grid :data="tableData" :columns="columns" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button as TinyButton, Grid as TinyGrid, Input as TinyInput, Select as TinySelect, Option as TinyOption, Tag as TinyTag, Modal } from '@opentiny/vue'
import { h } from 'vue'
import type { Product } from '@/types/product'

const searchKeyword = ref('')
const category = ref('')

const tableData = ref<Product[]>([
  { id: 1, name: '智能手机', category: '电子产品', price: 2999, stock: 150, status: 'active', createdAt: '2023-01-01', updatedAt: '2023-01-01' },
  { id: 2, name: '笔记本电脑', category: '电子产品', price: 5999, stock: 80, status: 'active', createdAt: '2023-01-01', updatedAt: '2023-01-01' },
  { id: 3, name: '平板电脑', category: '电子产品', price: 1999, stock: 0, status: 'inactive', createdAt: '2023-01-01', updatedAt: '2023-01-01' },
  { id: 4, name: '办公椅', category: '家居用品', price: 399, stock: 200, status: 'active', createdAt: '2023-01-01', updatedAt: '2023-01-01' },
  { id: 5, name: 'T恤衫', category: '服装', price: 89, stock: 300, status: 'active', createdAt: '2023-01-01', updatedAt: '2023-01-01' }
])

const columns = [
  { type: 'index', title: '序号', width: 60 },
  { field: 'id', title: 'ID', width: 80 },
  { field: 'name', title: '产品名称', width: 150 },
  { field: 'category', title: '分类', width: 120 },
  { field: 'price', title: '价格', width: 100 },
  { field: 'stock', title: '库存', width: 100 },
  { 
    field: 'status', 
    title: '状态', 
    width: 100,
    slots: {
      default: ({ row }: { row: Product }) => {
        return h(TinyTag, {
          type: row.status === 'active' ? 'success' : 'warning'
        }, () => row.status === 'active' ? '上架' : '缺货')
      }
    }
  },
  { 
    field: 'actions', 
    title: '操作', 
    width: 180,
    slots: {
      default: ({ row }: { row: Product }) => {
        return h('div', { style: 'display: flex; gap: 8px;' }, [
          h(TinyButton, {
            size: 'small',
            onClick: () => handleEdit(row)
          }, () => '编辑'),
          h(TinyButton, {
            size: 'small',
            type: 'danger',
            onClick: () => handleDelete(row)
          }, () => '删除')
        ])
      }
    }
  }
]

function handleAdd() {
  Modal.message({ message: '添加产品功能', status: 'info' })
}

function handleEdit(product: Product) {
  Modal.message({ message: `编辑产品: ${product.name}`, status: 'info' })
}

function handleDelete(product: Product) {
  Modal.confirm({
    message: `确定删除产品 ${product.name} 吗？`,
    title: '确认删除'
  }).then(() => {
    Modal.message({ message: '删除成功', status: 'success' })
  })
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

.products-page {
  .search-bar {
    display: flex;
    align-items: center;
  }
}
</style>
