<template>
  <div class="line-chart-wrapper">
    <div v-if="!chartData || chartData.length === 0" class="chart-empty">暂无数据</div>
    <tiny-chart-line v-else :options="chartOptions" :style="{ height, width }"></tiny-chart-line>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  data: {
    labels: string[]
    datasets: Array<{
      name: string
      data: number[]
      color?: string
    }>
  }
  height?: string
  width?: string
}

const props = withDefaults(defineProps<Props>(), {
  height: '300px',
  width: '100%'
})

const chartData = computed(() => props.data?.labels || [])

const chartOptions = computed(() => {
  if (!props.data || !props.data.labels) {
    return { data: [] }
  }

  return {
    padding: [50, 30, 50, 20],
    legend: {
      show: true,
      icon: 'line'
    },
    data: props.data.labels.map((label, index) => {
      const row: any = { Month: label }
      props.data.datasets.forEach(dataset => {
        row[dataset.name] = dataset.data[index]
      })
      return row
    })
  }
})
</script>

<style scoped lang="scss">
.line-chart-wrapper {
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
