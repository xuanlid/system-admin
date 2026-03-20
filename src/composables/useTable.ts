import { ref, reactive } from 'vue'

export function useTable<T = any>(
  fetchFn: (params: any) => Promise<{ list: T[]; total: number }>
) {
  const loading = ref(false)
  const data = ref<T[]>([])
  const total = ref(0)
  
  const pagination = reactive({
    page: 1,
    pageSize: 10
  })

  async function fetchData(params?: any) {
    loading.value = true
    try {
      const result = await fetchFn({ ...pagination, ...params })
      data.value = result.list
      total.value = result.total
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      loading.value = false
    }
  }

  function handlePageChange(page: number) {
    pagination.page = page
    fetchData()
  }

  function handleSizeChange(size: number) {
    pagination.pageSize = size
    pagination.page = 1
    fetchData()
  }

  function refresh() {
    pagination.page = 1
    fetchData()
  }

  return {
    loading,
    data,
    total,
    pagination,
    fetchData,
    handlePageChange,
    handleSizeChange,
    refresh
  }
}
