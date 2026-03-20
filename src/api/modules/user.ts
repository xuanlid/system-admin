import { request } from '../request'
import type { UserInfo, UserListParams, UserListResponse } from '@/types/user'

export function getUserList(params: UserListParams) {
  return request.get<UserListResponse>('/users', { params })
}

export function getUserInfo() {
  return request.get<{ userInfo: UserInfo; permissions: string[] }>('/user/info')
}

export function createUser(data: Partial<UserInfo>) {
  return request.post('/users', data)
}

export function updateUser(id: number, data: Partial<UserInfo>) {
  return request.put(`/users/${id}`, data)
}

export function deleteUser(id: number) {
  return request.delete(`/users/${id}`)
}
