'use client'

import { ShoppingCart, ChevronUp } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { formatPrice } from '@/lib/stripe'
import { useState } from 'react'

export default function FloatingCart() {
  const { state } = useCart()
  const [isExpanded, setIsExpanded] = useState(false)

  if (state.items.length === 0) {
    return null
  }

  const totalItems = state.items.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="fixed bottom-4 left-4 z-50" dir="rtl">
      {/* Floating Cart Button */}
      <div className="bg-blue-600 text-white rounded-lg shadow-lg overflow-hidden">
        {/* Main Cart Info */}
        <div 
          className="flex items-center justify-between p-3 cursor-pointer hover:bg-blue-700 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            </div>
            <div>
              <div className="text-sm font-medium">
                {totalItems} מוצרים
              </div>
              <div className="text-lg font-bold">
                {formatPrice(state.total)}
              </div>
            </div>
          </div>
          
          <ChevronUp 
            className={`h-5 w-5 transform transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`} 
          />
        </div>

        {/* Expanded Cart Items */}
        {isExpanded && (
          <div className="border-t border-blue-500 bg-blue-50 text-blue-900 max-h-60 overflow-y-auto">
            {state.items.map((item) => (
              <div key={item.product.id} className="p-3 border-b border-blue-200 last:border-b-0">
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <div className="text-sm font-medium line-clamp-1">
                      {item.product.name}
                    </div>
                    <div className="text-xs text-blue-600">
                      {item.product.unit_type === 'weight' 
                        ? `${item.quantity} ק״ג` 
                        : `${item.quantity} יח׳`}
                    </div>
                  </div>
                  <div className="text-sm font-semibold">
                    {formatPrice(item.product.price * item.quantity)}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Checkout Button */}
            <div className="p-3 bg-blue-600">
              <button
                onClick={() => window.location.href = '/checkout'}
                className="w-full bg-white text-blue-600 font-medium py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors"
              >
                לתשלום
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}