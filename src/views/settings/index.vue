<template>
  <div class="settings-page">
    <h1 class="page-title">系统设置</h1>
    
    <tiny-tabs v-model="activeTab">
      <tiny-tab-item title="基本设置" name="basic" />
      <tiny-tab-item title="安全设置" name="security" />
      <tiny-tab-item title="通知设置" name="notification" />
    </tiny-tabs>
    
    <div class="card">
      <div class="card-header">
        <div class="card-title">基本设置</div>
      </div>
      <div class="form-container">
        <tiny-form :model="formData" label-position="left" label-width="100px">
          <tiny-form-item label="系统名称">
            <tiny-input v-model="formData.systemName" />
          </tiny-form-item>
          <tiny-form-item label="系统描述">
            <tiny-input v-model="formData.systemDesc" type="textarea" :rows="3" />
          </tiny-form-item>
          <tiny-form-item label="系统语言">
            <tiny-select v-model="formData.language">
              <tiny-option label="简体中文" value="zh-CN" />
              <tiny-option label="English" value="en-US" />
            </tiny-select>
          </tiny-form-item>
          <tiny-form-item label="时区设置">
            <tiny-select v-model="formData.timezone">
              <tiny-option label="北京时间 (UTC+8)" value="Asia/Shanghai" />
              <tiny-option label="格林威治时间 (UTC)" value="UTC" />
            </tiny-select>
          </tiny-form-item>
          <tiny-form-item>
            <tiny-button type="primary" @click="handleSave">保存设置</tiny-button>
          </tiny-form-item>
        </tiny-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Tabs as TinyTabs, TabItem as TinyTabItem, Form as TinyForm, FormItem as TinyFormItem, Input as TinyInput, Select as TinySelect, Option as TinyOption, Button as TinyButton, Modal } from '@opentiny/vue'

const activeTab = ref('basic')

const formData = reactive({
  systemName: 'Vue管理系统',
  systemDesc: '这是一个基于Vue.js开发的管理系统',
  language: 'zh-CN',
  timezone: 'Asia/Shanghai'
})

function handleSave() {
  Modal.message({ message: '保存成功', status: 'success' })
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

.settings-page {
  :deep(.tiny-tabs) {
    margin-bottom: 20px;
  }

  .form-container {
    max-width: 600px;
  }
}
</style>
