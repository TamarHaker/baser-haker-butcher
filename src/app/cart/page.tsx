'use client'

import { useCart } from '@/contexts/CartContext'
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
  const { state, dispatch } = useCart()

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch({ type: 'REMOVE_ITEM', productId })
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', productId, quantity: newQuantity })
    }
  }

  const removeItem = (productId: number) => {
    dispatch({ type: 'REMOVE_ITEM', productId })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <div className="text-6xl mb-6">🛒</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              העגלה שלך ריקה
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              הוסף מוצרים לעגלה כדי להתחיל לקנות
            </p>
            <Link
              href="/products"
              className="inline-flex items-center bg-red-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors"
            >
              <ShoppingBag className="ml-2" size={24} />
              התחל לקנות
            </Link>
          </div>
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
            עגלת הקניות שלך
          </h1>
          <p className="text-lg text-gray-600">
            {state.items.length} פריטים בעגלה
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">פריטים בעגלה</h2>
                <button
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  רוקן עגלה
                </button>
              </div>

              <div className="space-y-4">
                {state.items.map((item) => (
                  <div key={item.product.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    {/* Product Image */}
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.product.image_url ? (
                        <img 
                          src={item.product.image_url} 
                          alt={item.product.name_hebrew}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <div className="text-gray-400 text-2xl">🥩</div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-800 truncate">
                        {item.product.name_hebrew}
                      </h3>
                      <p className="text-sm text-gray-600">
                        ₪{item.product.price.toFixed(2)} ל{item.product.unit}
                      </p>
                      <div className="flex items-center mt-1">
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {item.product.categories?.name_hebrew}
                        </span>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded mr-2">
                          {item.product.kashrut?.symbol}
                        </span>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - (item.product.is_weight_based ? 0.1 : 1))}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-16 text-center font-medium">
                        {item.quantity} {item.product.unit}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + (item.product.is_weight_based ? 0.1 : 1))}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Price & Remove */}
                    <div className="text-left">
                      <div className="text-lg font-semibold text-gray-800">
                        ₪{(item.product.price * item.quantity).toFixed(2)}
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-red-600 hover:text-red-700 mt-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-semibold mb-6">סיכום הזמנה</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>סה"כ פריטים:</span>
                  <span>{state.items.reduce((total, item) => total + item.quantity, 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span>סה"כ מוצרים:</span>
                  <span>₪{state.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>משלוח:</span>
                  <span>חינם</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>סה"כ לתשלום:</span>
                    <span>₪{state.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  href="/checkout"
                  className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors text-center block"
                >
                  המשך לתשלום
                </Link>
                <Link
                  href="/products"
                  className="w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-center block"
                >
                  המשך קניות
                </Link>
              </div>

              {/* Additional Info */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">משלוח חינם!</h3>
                <p className="text-sm text-green-700">
                  משלוח חינם לכל הזמנה. זמן משלוח: 1-2 ימי עסקים
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}