'use client'

import { useState } from 'react'
import { Eye, EyeOff, Package, Search } from 'lucide-react'
import { formatPrice } from '@/lib/stripe'

interface Product {
  id: string
  name: string
  price: number
  category: string
  kosher_certification: string
  unit_type: 'weight' | 'package'
  description?: string
  is_available: boolean
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'אנטריקוט אצבעות',
    price: 91.00,
    category: 'בשר',
    kosher_certification: 'שארית ישראל',
    unit_type: 'weight',
    description: 'חתיכות אנטריקוט איכותיות',
    is_available: true
  },
  {
    id: '2',
    name: 'המבורגר בקר',
    price: 23.50,
    category: 'בשר',
    kosher_certification: 'שארית ישראל',
    unit_type: 'package',
    description: 'המבורגר בקר טרי',
    is_available: true
  },
  {
    id: '3',
    name: 'שניצל אמיתי גלאט עוף',
    price: 51.00,
    category: 'עוף',
    kosher_certification: 'קהילות',
    unit_type: 'package',
    description: 'שניצל עוף אמיתי',
    is_available: true
  },
  {
    id: '4',
    name: 'בורקס תפו"א',
    price: 17.00,
    category: 'מוצרי קירור',
    kosher_certification: 'בד"ץ העדה החרדית',
    unit_type: 'package',
    description: 'בורקס תפוחי אדמה טעים',
    is_available: true
  },
  {
    id: '5',
    name: 'לשון',
    price: 125.90,
    category: 'בשר',
    kosher_certification: 'נויברט',
    unit_type: 'weight',
    description: 'לשון טריה',
    is_available: false
  },
  {
    id: '6',
    name: 'קישקע פרווה',
    price: 20.00,
    category: 'מוצרי קירור',
    kosher_certification: 'לנדאו',
    unit_type: 'package',
    description: 'קישקע פרווה איכותי',
    is_available: true
  }
]

export default function SellerProductsPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const toggleProductAvailability = (productId: string) => {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === productId
          ? { ...product, is_available: !product.is_available }
          : product
      )
    )
  }

  const availableCount = products.filter(p => p.is_available).length
  const unavailableCount = products.filter(p => !p.is_available).length

  return (
    <div className="min-h-screen bg-gray-50 py-8" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ניהול מוצרים</h1>
          <p className="text-lg text-gray-600 mb-4">
            נהל את זמינות המוצרים בחנות
          </p>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Package className="h-4 w-4 text-yellow-600 ml-2" />
              <span className="font-medium text-yellow-900">הערה חשובה:</span>
            </div>
            <p className="text-sm text-yellow-800">
              מוצרים שמסומנים כ"לא קיים" לא יופיעו ללקוחות בכלל. השתמש באפשרות זו רק למוצרים שהפסקת למכור באופן קבוע.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center">
                <Eye className="h-8 w-8 text-green-600" />
                <div className="mr-3">
                  <p className="text-2xl font-semibold text-gray-900">{availableCount}</p>
                  <p className="text-sm text-gray-600">מוצרים זמינים</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center">
                <EyeOff className="h-8 w-8 text-red-600" />
                <div className="mr-3">
                  <p className="text-2xl font-semibold text-gray-900">{unavailableCount}</p>
                  <p className="text-sm text-gray-600">מוצרים לא קיימים</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-600" />
                <div className="mr-3">
                  <p className="text-2xl font-semibold text-gray-900">{products.length}</p>
                  <p className="text-sm text-gray-600">סה"כ מוצרים</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="relative">
            <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="חפש מוצרים..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
        </div>

        {/* Products List */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              רשימת מוצרים ({filteredProducts.length})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredProducts.map((product) => (
              <div key={product.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <h3 className="text-lg font-medium text-gray-900">
                        {product.name}
                      </h3>
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        product.is_available 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {product.is_available ? 'זמין' : 'לא קיים'}
                      </span>
                    </div>
                    
                    <div className="mt-1 text-sm text-gray-500">
                      <p>{product.category} • {product.kosher_certification}</p>
                      <p>{formatPrice(product.price)} / {product.unit_type === 'weight' ? 'ק״ג' : 'יחידה'}</p>
                      {product.description && (
                        <p className="mt-1">{product.description}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 space-x-reverse">
                    <button
                      onClick={() => toggleProductAvailability(product.id)}
                      className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                        product.is_available
                          ? 'bg-red-100 text-red-700 hover:bg-red-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {product.is_available ? (
                        <>
                          <EyeOff className="h-4 w-4 ml-2" />
                          סמן כלא קיים
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4 ml-2" />
                          החזר לזמין
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                לא נמצאו מוצרים
              </h3>
              <p className="text-gray-600">
                נסה לשנות את תנאי החיפוש
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}