import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database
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

export interface Category {
  id: number
  name: string
  name_hebrew: string
  description?: string
}

export interface Kashrut {
  id: number
  name: string
  name_hebrew: string
  symbol?: string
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
  order_items?: OrderItem[]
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
  products?: Product
}