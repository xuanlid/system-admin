import { ref, onMounted, onUnmounted, type Ref } from 'vue'
import HuiCharts from '@opentiny/vue-huicharts'

export function useChart(chartRef: Ref<HTMLElement | null>) {
  const chartInstance = ref<any>(null)

  function initChart() {
    if (!chartRef.value) return
    chartInstance.value = new HuiCharts()
    chartInstance.value.init(chartRef.value)
  }

  function setSimpleOption(chartType: string, option: any) {
    if (!chartInstance.value) return
    chartInstance.value.setSimpleOption(chartType, option)
  }

  function resize() {
    if (chartInstance.value) {
      chartInstance.value.resize()
    }
  }

  function dispose() {
    if (chartInstance.value) {
      chartInstance.value.dispose()
    }
    chartInstance.value = null
  }

  onMounted(() => {
    initChart()
    window.addEventListener('resize', resize)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', resize)
    dispose()
  })

  return {
    chartInstance,
    setSimpleOption,
    resize
  }
}
