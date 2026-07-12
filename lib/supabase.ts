import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper functions for database operations
export const getProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      categories(name, name_hebrew),
      kashrut(name, name_hebrew, symbol)
    `)
    .eq('is_available', true)
    .order('name_hebrew')
  
  if (error) throw error
  return data
}

export const getCategories = async () => {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name_hebrew')
  
  if (error) throw error
  return data
}

export const getKashrut = async () => {
  const { data, error } = await supabase
    .from('kashrut')
    .select('*')
    .order('name_hebrew')
  
  if (error) throw error
  return data
}