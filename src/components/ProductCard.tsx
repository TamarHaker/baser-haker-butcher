'use client'

import { useState, useEffect } from 'react'
import { Plus, Minus, ShoppingCart, Scale, Package } from 'lucide-react'
import { Product } from '@/lib/supabase'
import { formatPrice } from '@/lib/stripe'
import { useCart } from '@/contexts/CartContext'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  if (!product || !product.id) {
    return null
  }

  const { state, dispatch } = useCart()
  
  // Check if product is in cart
  const cartItem = state.items.find(item => item.product.id === product.id)
  const isInCart = !!cartItem
  
  // Use cart quantity if in cart, otherwise default quantity
  const [quantity, setQuantity] = useState(
    cartItem?.quantity || (product.unit_type === 'weight' ? 0.5 : 1)
  )
  
  // Update quantity when cart changes
  useEffect(() => {
    if (cartItem) {
      setQuantity(cartItem.quantity)
    } else {
      // Reset to default when removed from cart
      setQuantity(product.unit_type === 'weight' ? 0.5 : 1)
    }
  }, [cartItem, product.unit_type])

  const handleQuantityChange = (newQuantity: number) => {
    if (product.unit_type === 'weight') {
      // For weight-based products, minimum 0.5kg, increment by 0.5
      setQuantity(Math.max(0.5, Math.round(newQuantity * 2) / 2))
    } else {
      // For package-based products, minimum 1, increment by 1
      setQuantity(Math.max(1, Math.round(newQuantity)))
    }
  }

  const addToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, quantity }
    })
  }

  const updateCartQuantity = (newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch({ type: 'REMOVE_ITEM', payload: product.id })
    } else {
      dispatch({
        type: 'UPDATE_QUANTITY',
        payload: { productId: product.id, quantity: newQuantity }
      })
    }
  }

  const getCertificationColor = (cert: string) => {
    const colors = {
      'שארית ישראל': 'bg-blue-100 text-blue-800',
      'נויברט': 'bg-green-100 text-green-800',
      'בד"ץ': 'bg-purple-100 text-purple-800',
      'גלאט עוף': 'bg-yellow-100 text-yellow-800',
      'חפץ חיים': 'bg-orange-100 text-orange-800',
      'פרווה': 'bg-gray-100 text-gray-800',
      'אלדג': 'bg-red-100 text-red-800',
      'בודק': 'bg-indigo-100 text-indigo-800',
      'צפראי': 'bg-pink-100 text-pink-800',
      'בגן': 'bg-green-100 text-green-800',
      'לטקס': 'bg-blue-100 text-blue-800',
      'טבעול': 'bg-purple-100 text-purple-800',
      'טוגן': 'bg-yellow-100 text-yellow-800',
      'תפוגן': 'bg-orange-100 text-orange-800'
    }
    return colors[cert as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      'בשר': 'bg-red-500',
      'עוף': 'bg-yellow-500',
      'מוצרי קירור': 'bg-green-500'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-500'
  }

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border-2 ${
      isInCart ? 'border-green-400 bg-green-50 shadow-green-100' : 'border-gray-200 hover:border-gray-300'
    }`} dir="rtl">
      {/* Product Image Placeholder */}
      <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 relative">
        {isInCart && (
          <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <ShoppingCart className="h-3 w-3" />
            בעגלה
          </div>
        )}
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(product.category)} text-white`}>
            {product.category}
          </span>
        </div>
        <div className="absolute bottom-2 left-2">
          {product.unit_type === 'weight' ? (
            <Scale className="h-6 w-6 text-gray-600" />
          ) : (
            <Package className="h-6 w-6 text-gray-600" />
          )}
        </div>

      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Kosher Certification */}
        <div className="mb-3">
          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCertificationColor(product.kosher_certification)}`}>
            {product.kosher_certification}
          </span>
        </div>

        {/* Price and Unit */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-right">
            <span className="text-2xl font-bold text-red-600">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm text-gray-500 mr-1">
              {product.unit_type === 'weight' ? '/ ק״ג' : '/ יחידה'}
            </span>
          </div>
        </div>

        {/* Quantity Controls and Add to Cart */}
        <div className="space-y-3">
          {!isInCart ? (
            /* Not in cart - show quantity selector and add to cart button */
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  כמות: {product.unit_type === 'weight' ? `${quantity} ק״ג` : `${quantity} יחידות`}
                </span>
              </div>

              <div className="flex items-center justify-center space-x-3 space-x-reverse">
                <button
                  onClick={() => handleQuantityChange(quantity - (product.unit_type === 'weight' ? 0.5 : 1))}
                  className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                  disabled={quantity <= (product.unit_type === 'weight' ? 0.5 : 1)}
                >
                  <Minus className="h-4 w-4" />
                </button>

                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => handleQuantityChange(Number(e.target.value))}
                  min={product.unit_type === 'weight' ? '0.5' : '1'}
                  step={product.unit_type === 'weight' ? '0.5' : '1'}
                  className="w-20 text-center border border-gray-300 rounded px-2 py-1"
                />

                <button
                  onClick={() => handleQuantityChange(quantity + (product.unit_type === 'weight' ? 0.5 : 1))}
                  className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Total Price */}
              <div className="text-center text-lg font-semibold text-green-600">
                סה״כ: {formatPrice(product.price * quantity)}
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={addToCart}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2 space-x-reverse"
              >
                <Plus className="h-4 w-4" />
                <span>הוסף לסל</span>
              </button>
            </>
          ) : (
            /* In cart - show quantity controls with current cart quantity */
            <>
              <div className="text-center text-lg font-semibold text-green-600 mb-3">
                סה״כ: {formatPrice(product.price * cartItem!.quantity)}
              </div>
              
              <div className="flex items-center justify-center space-x-3 space-x-reverse bg-green-100 rounded-lg py-3">
                <button
                  onClick={() => updateCartQuantity(cartItem!.quantity - (product.unit_type === 'weight' ? 0.5 : 1))}
                  className="p-2 rounded-full bg-white hover:bg-gray-50 transition-colors border border-green-300"
                  disabled={cartItem!.quantity <= (product.unit_type === 'weight' ? 0.5 : 1)}
                >
                  <Minus className="h-4 w-4 text-red-600" />
                </button>

                <div className="text-center px-4">
                  <div className="text-lg font-bold text-green-700">
                    {cartItem!.quantity}
                  </div>
                  <div className="text-sm text-green-600">
                    {product.unit_type === 'weight' ? 'ק״ג' : 'יח׳'}
                  </div>
                </div>

                <button
                  onClick={() => updateCartQuantity(cartItem!.quantity + (product.unit_type === 'weight' ? 0.5 : 1))}
                  className="p-2 rounded-full bg-white hover:bg-gray-50 transition-colors border border-green-300"
                >
                  <Plus className="h-4 w-4 text-green-600" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}