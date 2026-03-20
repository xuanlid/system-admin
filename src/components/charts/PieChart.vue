<template>
  <div class="pie-chart-wrapper">
    <div v-if="!chartData || chartData.length === 0" class="chart-empty">暂无数据</div>
    <tiny-chart-pie v-else :options="chartOptions" :style="{ height, width }"></tiny-chart-pie>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  data: Array<{
    name: string
    value: number
    color?: string
  }>
  height?: string
  width?: string
  doughnut?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  height: '300px',
  width: '100%',
  doughnut: false
})

const chartData = computed(() => props.data || [])

const chartOptions = computed(() => {
  if (!props.data || props.data.length === 0) {
    return { data: [] }
  }

  return {
    padding: [50, 30, 50, 20],
    legend: {
      show: true,
      icon: 'circle'
    },
    data: props.data.map(item => ({
      name: item.name,
      value: item.value
    }))
  }
})
</script>

<style scoped lang="scss">
.pie-chart-wrapper {
  width: 100%;
  height: 100%;
}

.chart-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #94a3b8;
  font-size: 14px;
}
</style>
