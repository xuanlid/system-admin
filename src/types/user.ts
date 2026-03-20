export interface UserInfo {
  id: number
  name: string
  email: string
  avatar?: string
  role: string
  status: 'active' | 'inactive'
}

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  userInfo: UserInfo
}

export interface UserListParams {
  page: number
  pageSize: number
  keyword?: string
  status?: string
}

export interface UserListResponse {
  list: UserInfo[]
  total: number
}
