'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Shield, Clock, Truck, Search } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import { Product } from '@/lib/supabase'
import { allProducts } from '@/data/products'

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>(allProducts)

  // סינון המוצרים לפי קטגוריה וחיפוש
  const filterProducts = (category: string, search: string) => {
    let filtered = allProducts
    
    // אם יש חיפוש - חפש בכל המוצרים (מתעלם מקטגוריה)
    if (search.trim()) {
      filtered = allProducts.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      )
    } else {
      // אם אין חיפוש - סנן לפי קטגוריה
      if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category)
      }
    }
    
    setDisplayedProducts(filtered)
  }

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category)
    filterProducts(category, searchTerm)
  }

  const handleSearch = (search: string) => {
    setSearchTerm(search)
    filterProducts(selectedCategory, search)
  }

  const categories = ['בשר', 'עוף', 'הודו', 'מוצרי קירור', 'דגים']
  return (
    <div className="min-h-screen" dir="rtl">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-800 to-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              בשר הקר
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              קצביית כשרה מובחרת - בשר איכותי ומוצרי מזון טריים עם הכשר מהודר
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:space-x-reverse sm:flex sm:justify-center">
              <Link
                href="/products"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-red-600 bg-white hover:bg-gray-50 transition-colors"
              >
                <ShoppingCart className="ml-2 h-5 w-5" />
                התחל לקנות עכשיו
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-red-700 transition-colors"
              >
                עיין בקטגוריות
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              למה לבחור בנו?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              אנחנו מתחייבים לספק לכם את המוצרים הטובים ביותר עם שירות מעולה
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="text-center">
              <div className="bg-red-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-10 w-10 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">כשרות מהודרת</h3>
              <p className="text-gray-600">
                כל המוצרים שלנו עם הכשר מהודר מהרבנויות המובילות
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center">
              <div className="bg-green-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">טרי יומי</h3>
              <p className="text-gray-600">
                מוצרים טריים שמגיעים מדי יום מהמשחטות הטובות ביותר
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center">
              <div className="bg-blue-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Truck className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">משלוח מהיר</h3>
              <p className="text-gray-600">
                משלוח עד הבית באותו היום בשעות נוחות עבורכם
              </p>
            </div>

            {/* Feature 4 */}
            <div className="text-center">
              <div className="bg-yellow-100 rounded-full p-6 w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="h-10 w-10 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">הזמנה נוחה</h3>
              <p className="text-gray-600">
                מערכת הזמנות מקוונת פשוטה ונוחה עם תשלום מאובטח
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All Products by Category */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              כל המוצרים שלנו
            </h2>
            <p className="text-lg text-gray-600">
              מגוון רחב של מוצרים איכותיים עם הכשר מהודר
            </p>
          </div>

          {/* שדה חיפוש */}
          <div className="mb-8 max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="חפש מוצרים..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pr-10 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-right"
              />
            </div>
          </div>

          {/* כפתורי סינון */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => handleCategoryFilter('all')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                כל המוצרים
              </button>
              <button
                onClick={() => handleCategoryFilter('עוף')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === 'עוף'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                🐔 עוף
              </button>
              <button
                onClick={() => handleCategoryFilter('בשר')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === 'בשר'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                🥩 בשר בקר
              </button>
              <button
                onClick={() => handleCategoryFilter('מוצרי קירור')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === 'מוצרי קירור'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                ❄️ מוצרי קירור
              </button>
              <button
                onClick={() => handleCategoryFilter('דגים')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === 'דגים'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                🐟 דגים
              </button>
              <button
                onClick={() => handleCategoryFilter('הודו')}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === 'הודו'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                🦃 הודו
              </button>
            </div>
          </div>

          {/* תצוגת מוצרים מאוחדת */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {displayedProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                לא נמצאו מוצרים
              </h3>
              <p className="text-gray-600 mb-4">
                {searchTerm ? `לא נמצאו מוצרים עבור חיפוש "${searchTerm}"` : selectedCategory === 'all' ? 'לא נמצאו מוצרים' : `לא נמצאו מוצרים בקטגוריה ${selectedCategory}`}
              </p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('all')
                  setDisplayedProducts(allProducts)
                }}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                הצג את כל המוצרים
              </button>
            </div>
          )}

          {displayedProducts.length > 0 && (
            <div className="text-center mt-8">
              <Link
                href="/products"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition-colors"
              >
                צפה בעמוד המוצרים המלא
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              הקטגוריות שלנו
            </h2>
            <p className="text-lg text-gray-600">
              מגוון רחב של מוצרים איכותיים בכל הקטגוריות
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category 1 */}
            <Link href="/products?category=בשר" className="group">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-48 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">🥩</span>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-center group-hover:text-red-600 transition-colors">
                    בשר
                  </h3>
                  <p className="text-gray-600 text-center mt-2">
                    בשר בקר איכותי ומגוון חלקים
                  </p>
                </div>
              </div>
            </Link>

            {/* Category 2 */}
            <Link href="/products?category=עוף" className="group">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-48 bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">🐔</span>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-center group-hover:text-yellow-600 transition-colors">
                    עוף
                  </h3>
                  <p className="text-gray-600 text-center mt-2">
                    עוף והודו טריים ומעובדים
                  </p>
                </div>
              </div>
            </Link>

            {/* Category 3 */}
            <Link href="/products?category=דגים" className="group">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">🐟</span>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-center group-hover:text-blue-600 transition-colors">
                    דגים
                  </h3>
                  <p className="text-gray-600 text-center mt-2">
                    דגים טריים וקפואים
                  </p>
                </div>
              </div>
            </Link>

            {/* Category 4 */}
            <Link href="/products?category=מוצרי קירור" className="group">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">❄️</span>
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-center group-hover:text-green-600 transition-colors">
                    מוצרי קירור
                  </h3>
                  <p className="text-gray-600 text-center mt-2">
                    קפואים, ירקות ומוצרי מזון
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-8">
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition-colors"
            >
              צפה בכל המוצרים
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-red-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            מוכנים להתחיל לקנות?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            הצטרפו לאלפי לקוחות מרוצים שבוחרים בבשר הקר לקניות המזון שלהם
          </p>
          <Link
            href="/products"
            className="inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-md text-red-600 bg-white hover:bg-gray-50 transition-colors"
          >
            <ShoppingCart className="ml-2 h-6 w-6" />
            התחל לקנות עכשיו
          </Link>
        </div>
      </section>
    </div>
  )
}