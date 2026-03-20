export interface PageParams {
  page: number
  pageSize: number
}

export interface PageResponse<T> {
  list: T[]
  total: number
}

export interface StatData {
  title: string
  value: number | string
  icon: string
  color: string
  trend?: number
}

export interface ChartData {
  labels: string[]
  datasets: {
    name: string
    data: number[]
    color?: string
  }[]
}

export interface MenuItem {
  path: string
  name: string
  icon: string
  title: string
}
