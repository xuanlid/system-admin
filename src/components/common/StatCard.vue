<template>
  <div class="stat-card" :style="{ '--card-gradient': gradient }">
    <div class="stat-background"></div>
    <div class="stat-content">
      <div class="stat-icon-wrapper">
        <div class="stat-icon">
          <span class="icon">{{ icon }}</span>
        </div>
        <div class="icon-glow"></div>
      </div>
      <div class="stat-info">
        <div class="stat-value">{{ value }}</div>
        <div class="stat-title">{{ title }}</div>
        <div class="stat-trend" v-if="trend">
          <span :class="trend > 0 ? 'trend-up' : 'trend-down'">
            {{ trend > 0 ? '↑' : '↓' }} {{ Math.abs(trend) }}%
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  value: string | number
  icon: string
  color: string
  trend?: number
}>()

const gradient = computed(() => {
  const colorMap: Record<string, string> = {
    '#667eea': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    '#10b981': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    '#f59e0b': 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    '#ef4444': 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    '#3b82f6': 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  }
  return colorMap[props.color] || `linear-gradient(135deg, ${props.color} 0%, ${props.color} 100%)`
})
</script>

<style scoped lang="scss">
.stat-card {
  position: relative;
  background: #ffffff;
  border-radius: 1.5rem;
  padding: 24px;
  overflow: hidden;
  border: 1px solid #f1f5f9;
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;

  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    border-color: transparent;
    
    .stat-background {
      opacity: 0.15;
      transform: scale(1.1);
    }
    
    .stat-icon {
      transform: scale(1.1) rotate(5deg);
    }
    
    .icon-glow {
      opacity: 0.6;
      transform: scale(1.5);
    }
  }
}

.stat-background {
  position: absolute;
  top: -50%;
  right: -20%;
  width: 200px;
  height: 200px;
  background: var(--card-gradient);
  border-radius: 50%;
  opacity: 0.08;
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
  filter: blur(40px);
}

.stat-content {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20px;
  z-index: 1;
}

.stat-icon-wrapper {
  position: relative;
  flex-shrink: 0;
}

.stat-icon {
  width: 64px;
  height: 64px;
  background: var(--card-gradient);
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
  
  .icon {
    font-size: 28px;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  }
}

.icon-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 64px;
  height: 64px;
  background: var(--card-gradient);
  border-radius: 50%;
  opacity: 0;
  filter: blur(20px);
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.stat-info {
  flex: 1;
  min-width: 0;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 4px;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.stat-title {
  font-size: 14px;
  color: #94a3b8;
  font-weight: 500;
  margin-bottom: 6px;
}

.stat-trend {
  font-size: 13px;
  font-weight: 600;
  
  .trend-up {
    color: #10b981;
  }
  
  .trend-down {
    color: #ef4444;
  }
}
</style>
