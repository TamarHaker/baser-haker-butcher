export interface Category {
  id: number
  name: string
  name_hebrew: string
  description?: string
  created_at: string
}

export interface Kashrut {
  id: number
  name: string
  name_hebrew: string
  symbol: string
  created_at: string
}

export interface Product {
  id: number
  name: string
  name_hebrew: string
  description?: string
  description_hebrew?: string
  price: number
  category_id: number
  kashrut_id: number
  is_weight_based: boolean
  unit: string
  image_url?: string
  is_available: boolean
  stock_quantity: number
  created_at: string
  categories?: Category
  kashrut?: Kashrut
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: number
  user_id: string
  total_amount: number
  status: string
  delivery_address?: string
  delivery_city?: string
  phone?: string
  notes?: string
  created_at: string
}

export interface OrderItem {
  id: number
  order_id: number
  product_id: number
  quantity: number
  unit_price: number
  total_price: number
  seller_notes?: string
  is_approved?: boolean
  actual_weight?: number
}