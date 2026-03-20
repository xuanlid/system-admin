<template>
  <div class="dashboard">
    <div class="page-header">
      <div>
        <h1 class="page-title">
          <span>仪表盘</span>
        </h1>
        <p class="page-subtitle">欢迎回来，这是您的数据概览</p>
      </div>
      <div class="header-actions">
        <tiny-button type="primary">
          <span class="btn-icon">📊</span>
          导出报表
        </tiny-button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stats-container">
      <StatCard
        v-for="(stat, index) in stats"
        :key="stat.title"
        :title="stat.title"
        :value="stat.value"
        :icon="stat.icon"
        :color="stat.color"
        :trend="stat.trend"
        :style="{ animationDelay: `${index * 100}ms` }"
        class="stat-item"
      />
    </div>
    
    <!-- 图表区域 -->
    <div class="charts-grid">
      <div class="card chart-card">
        <div class="card-header">
          <div class="card-title">访问量统计</div>
          <div class="card-actions">
            <tiny-button size="small" text>本周</tiny-button>
            <tiny-button size="small" text>本月</tiny-button>
          </div>
        </div>
        <LineChart :data="visitData" height="320px" />
      </div>
    </div>
    
    <!-- 最近活动 -->
    <div class="card activity-card">
      <div class="card-header">
        <div class="card-title">最近活动</div>
        <tiny-button size="small" text>查看全部</tiny-button>
      </div>
      <tiny-grid 
        :data="activities" 
        :columns="activityColumns" 
        :max-height="400"
        stripe
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Grid as TinyGrid, Button as TinyButton } from '@opentiny/vue'
import StatCard from '@/components/common/StatCard.vue'
import LineChart from '@/components/charts/LineChart.vue'

const stats = ref([
  { title: '总用户数', value: '1,254', icon: '👥', color: '#667eea', trend: 12.5 },
  { title: '今日订单', value: '524', icon: '🛒', color: '#10b981', trend: 8.3 },
  { title: '今日收入', value: '¥12,856', icon: '💰', color: '#f59e0b', trend: -3.2 },
  { title: '待处理问题', value: '12', icon: '⚠️', color: '#ef4444', trend: -15.7 }
])

const visitData = ref({
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  datasets: [
    { name: '访问量', data: [120, 132, 101, 134, 90, 230, 210], color: '#667eea' },
    { name: '注册量', data: [20, 32, 41, 34, 30, 50, 40], color: '#10b981' }
  ]
})

const activities = ref([
  { id: 1, user: '张三', action: '登录系统', time: '2023-07-20 09:30:15', status: '成功' },
  { id: 2, user: '李四', action: '修改密码', time: '2023-07-20 10:15:22', status: '成功' },
  { id: 3, user: '王五', action: '删除用户', time: '2023-07-20 11:05:47', status: '警告' },
  { id: 4, user: '赵六', action: '添加产品', time: '2023-07-20 14:20:33', status: '成功' },
  { id: 5, user: '钱七', action: '导出数据', time: '2023-07-20 16:45:18', status: '成功' }
])

const activityColumns = [
  { type: 'index', title: '序号', width: 60 },
  { field: 'user', title: '用户', width: 120 },
  { field: 'action', title: '操作', width: 150 },
  { field: 'time', title: '时间', width: 180 },
  { field: 'status', title: '状态', width: 100 }
]
</script>

<style scoped lang="scss">
.dashboard {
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
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
}

.page-subtitle {
  color: #94a3b8;
  font-size: 14px;
  margin-top: 8px;
}

.header-actions {
  display: flex;
  gap: 12px;
  
  .btn-icon {
    margin-right: 6px;
  }
}

.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.stat-item {
  animation: slideIn 0.5s ease-out backwards;
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  margin-bottom: 32px;
}

.chart-card {
  min-height: 400px;
}

.card-actions {
  display: flex;
  gap: 8px;
}

.activity-card {
  :deep(.tiny-grid) {
    border-radius: 0.5rem;
  }
  
  :deep(.tiny-grid__header) {
    background: #f1f5f9;
  }
  
  :deep(.tiny-grid__body-wrapper) {
    border-radius: 0 0 0.5rem 0.5rem;
  }
}

@media (max-width: 1200px) {
  .stats-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 16px;
  }
  
  .stats-container {
    grid-template-columns: 1fr;
  }
}
</style>
