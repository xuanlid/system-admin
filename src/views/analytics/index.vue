<template>
  <div class="analytics-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">
          <span>数据统计</span>
        </h1>
        <p class="page-subtitle">全面的数据分析和可视化</p>
      </div>
    </div>
    
    <tiny-tabs v-model="activeTab" class="analytics-tabs">
      <tiny-tab-item title="📊 访问统计" name="visit" />
      <tiny-tab-item title="👥 用户行为" name="behavior" />
      <tiny-tab-item title="💰 销售数据" name="sales" />
    </tiny-tabs>
    
    <!-- 访问统计 -->
    <div v-if="activeTab === 'visit'" class="tab-content">
      <div class="charts-grid">
        <div class="card chart-card">
          <div class="card-header">
            <div class="card-title">月度访问趋势</div>
          </div>
          <LineChart :data="visitTrendData" height="350px" />
        </div>
        
        <div class="card chart-card">
          <div class="card-header">
            <div class="card-title">访问来源分布</div>
          </div>
          <PieChart :data="sourceData" height="350px" :doughnut="true" />
        </div>
      </div>
      
      <div class="card chart-card">
        <div class="card-header">
          <div class="card-title">每日访问量对比</div>
        </div>
        <BarChart :data="dailyVisitData" height="350px" />
      </div>
    </div>
    
    <!-- 用户行为 -->
    <div v-if="activeTab === 'behavior'" class="tab-content">
      <div class="charts-grid">
        <div class="card chart-card">
          <div class="card-header">
            <div class="card-title">用户活跃度</div>
          </div>
          <LineChart :data="userActivityData" height="350px" />
        </div>
        
        <div class="card chart-card">
          <div class="card-header">
            <div class="card-title">设备分布</div>
          </div>
          <PieChart :data="deviceData" height="350px" />
        </div>
      </div>
    </div>
    
    <!-- 销售数据 -->
    <div v-if="activeTab === 'sales'" class="tab-content">
      <div class="card chart-card">
        <div class="card-header">
          <div class="card-title">月度销售额</div>
        </div>
        <BarChart :data="salesData" height="350px" :stack="true" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Tabs as TinyTabs, TabItem as TinyTabItem } from '@opentiny/vue'
import LineChart from '@/components/charts/LineChart.vue'
import BarChart from '@/components/charts/BarChart.vue'
import PieChart from '@/components/charts/PieChart.vue'

const activeTab = ref('visit')

// 访问趋势数据
const visitTrendData = ref({
  labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
  datasets: [
    { name: '访问量', data: [1200, 1900, 1500, 2100, 1800, 2400], color: '#667eea' },
    { name: '注册量', data: [200, 300, 250, 350, 300, 400], color: '#10b981' }
  ]
})

// 访问来源数据
const sourceData = ref([
  { name: '搜索引擎', value: 1548, color: '#667eea' },
  { name: '直接访问', value: 335, color: '#10b981' },
  { name: '邮件营销', value: 310, color: '#f59e0b' },
  { name: '联盟广告', value: 234, color: '#ef4444' },
  { name: '视频广告', value: 135, color: '#3b82f6' }
])

// 每日访问量数据
const dailyVisitData = ref({
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  datasets: [
    { name: 'PC端', data: [320, 302, 301, 334, 390, 330, 320], color: '#667eea' },
    { name: '移动端', data: [220, 182, 191, 234, 290, 330, 310], color: '#10b981' }
  ]
})

// 用户活跃度数据
const userActivityData = ref({
  labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
  datasets: [
    { name: '活跃用户', data: [50, 30, 120, 280, 350, 420, 200], color: '#667eea' },
    { name: '新增用户', data: [10, 5, 30, 60, 80, 100, 45], color: '#10b981' }
  ]
})

// 设备分布数据
const deviceData = ref([
  { name: 'PC', value: 1048, color: '#667eea' },
  { name: '手机', value: 735, color: '#10b981' },
  { name: '平板', value: 580, color: '#f59e0b' }
])

// 销售数据
const salesData = ref({
  labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
  datasets: [
    { name: '线上销售', data: [8200, 9300, 8500, 10100, 9800, 11400], color: '#667eea' },
    { name: '线下销售', data: [3200, 4300, 3500, 4100, 3800, 4400], color: '#10b981' }
  ]
})
</script>

<style scoped lang="scss">
.analytics-page {
  animation: fadeIn 0.5s ease-out;
}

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

.page-header {
  margin-bottom: 24px;
}

.page-subtitle {
  color: #94a3b8;
  font-size: 14px;
  margin-top: 8px;
}

.analytics-tabs {
  margin-bottom: 32px;
  
  :deep(.tiny-tabs__header) {
    background: #ffffff;
    border-radius: 1rem;
    padding: 8px;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }
  
  :deep(.tiny-tabs__item) {
    padding: 12px 24px;
    border-radius: 0.5rem;
    transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
    
    &:hover {
      background: #f1f5f9;
    }
    
    &.is-active {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
  }
}

.tab-content {
  animation: fadeIn 0.3s ease-out;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 24px;
}

.chart-card {
  min-height: 420px;
}

@media (max-width: 1200px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
