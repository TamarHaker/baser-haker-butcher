'use client'

import { useState } from 'react'
import { Plus, Minus, ShoppingCart } from 'lucide-react'
import { Product } from '@/lib/types'
import { useCart } from '@/contexts/CartContext'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(product.is_weight_based ? 0.5 : 1)
  const { dispatch } = useCart()

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      product,
      quantity
    })
    
    // Reset quantity after adding
    setQuantity(product.is_weight_based ? 0.5 : 1)
  }

  const adjustQuantity = (change: number) => {
    const step = product.is_weight_based ? 0.1 : 1
    const newQuantity = Math.max(step, quantity + change)
    setQuantity(Math.round(newQuantity * 10) / 10) // Round to 1 decimal place
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* תמונת מוצר */}
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        {product.image_url ? (
          <img 
            src={product.image_url} 
            alt={product.name_hebrew}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-400 text-4xl">🥩</div>
        )}
      </div>

      <div className="p-4">
        {/* שם המוצר */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {product.name_hebrew}
        </h3>

        {/* תיאור */}
        {product.description_hebrew && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description_hebrew}
          </p>
        )}

        {/* מידע נוסף */}
        <div className="flex items-center justify-between mb-3 text-sm">
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {product.categories?.name_hebrew}
          </span>
          <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
            {product.kashrut?.symbol} {product.kashrut?.name_hebrew}
          </span>
        </div>

        {/* מחיר */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-red-600">
            ₪{product.price.toFixed(2)}
          </span>
          <span className="text-gray-500 text-sm">
            ל{product.unit}
          </span>
        </div>

        {/* בחירת כמות */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium">כמות:</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => adjustQuantity(product.is_weight_based ? -0.1 : -1)}
              className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
            >
              <Minus size={16} />
            </button>
            <span className="w-16 text-center font-medium">
              {quantity} {product.unit}
            </span>
            <button
              onClick={() => adjustQuantity(product.is_weight_based ? 0.1 : 1)}
              className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* כפתור הוספה לעגלה */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
        >
          <ShoppingCart size={18} />
          <span>הוסף לעגלה - ₪{(product.price * quantity).toFixed(2)}</span>
        </button>
      </div>
    </div>
  )
}