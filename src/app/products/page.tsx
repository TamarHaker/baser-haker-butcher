'use client'

import { useState, useEffect } from 'react'
import { getProducts, getCategories, getKashrut } from '@/lib/supabase'
import { Product, Category, Kashrut } from '@/lib/types'
import ProductCard from '@/components/ProductCard'
import CategoryFilter from '@/components/CategoryFilter'

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [kashrut, setKashrut] = useState<Kashrut[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedKashrut, setSelectedKashrut] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  // Load data on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [productsData, categoriesData, kashrutData] = await Promise.all([
          getProducts(),
          getCategories(),
          getKashrut()
        ])
        
        setProducts(productsData)
        setCategories(categoriesData)
        setKashrut(kashrutData)
        setFilteredProducts(productsData)
      } catch (err) {
        setError('שגיאה בטעינת המוצרים')
        console.error('Error loading data:', err)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Filter products when filters change
  useEffect(() => {
    let filtered = products

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name_hebrew.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description_hebrew?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product =>
        product.category_id.toString() === selectedCategory
      )
    }

    // Filter by kashrut
    if (selectedKashrut) {
      filtered = filtered.filter(product =>
        product.kashrut_id.toString() === selectedKashrut
      )
    }

    setFilteredProducts(filtered)
  }, [products, searchTerm, selectedCategory, selectedKashrut])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">טוען מוצרים...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">שגיאה</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            המוצרים שלנו
          </h1>
          <p className="text-lg text-gray-600">
            מגוון רחב של מוצרי בשר, עוף ומזון איכותיים עם הכשר מהודר
          </p>
        </div>

        {/* Filters */}
        <CategoryFilter
          categories={categories}
          kashrut={kashrut}
          selectedCategory={selectedCategory}
          selectedKashrut={selectedKashrut}
          searchTerm={searchTerm}
          onCategoryChange={setSelectedCategory}
          onKashrutChange={setSelectedKashrut}
          onSearchChange={setSearchTerm}
        />

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            נמצאו {filteredProducts.length} מוצרים
            {selectedCategory && ` בקטגוריה ${categories.find(c => c.id.toString() === selectedCategory)?.name_hebrew}`}
            {selectedKashrut && ` עם הכשר ${kashrut.find(k => k.id.toString() === selectedKashrut)?.name_hebrew}`}
            {searchTerm && ` עבור "${searchTerm}"`}
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              לא נמצאו מוצרים
            </h3>
            <p className="text-gray-600 mb-4">
              נסה לשנות את הפילטרים או את מילות החיפוש
            </p>
            <button
              onClick={() => {
                setSelectedCategory('')
                setSelectedKashrut('')
                setSearchTerm('')
              }}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              איפוס מסננים
            </button>
          </div>
        )}
      </div>
    </div>
  )
}