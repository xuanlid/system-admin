export interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

export interface ProductListParams {
  page: number
  pageSize: number
  keyword?: string
  category?: string
}
