import { request } from '../request'

export interface DashboardData {
  stats: {
    totalUsers: number
    todayOrders: number
    todayRevenue: number
    pendingIssues: number
  }
  activities: Array<{
    id: number
    user: string
    action: string
    time: string
    status: string
    statusText: string
  }>
  visitData: {
    labels: string[]
    datasets: Array<{
      name: string
      data: number[]
    }>
  }
}

export function getDashboardData() {
  return request.get<DashboardData>('/dashboard')
}
