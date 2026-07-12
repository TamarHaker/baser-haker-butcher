'use client'

import { useState, useEffect } from 'react'
import { X, ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { formatPrice } from '@/lib/stripe'

export default function SideCart() {
  const { state, dispatch } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  
  // Auto open cart when items are added
  useEffect(() => {
    if (state.items.length > 0) {
      setIsOpen(true)
    }
  }, [state.items.length])

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      dispatch({ type: 'REMOVE_ITEM', payload: productId })
    } else {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } })
    }
  }

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId })
  }

  return (
    <>
      {/* Cart Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed right-4 top-1/2 transform -translate-y-1/2 z-50 p-3 rounded-full shadow-lg transition-all duration-300 ${
          state.items.length > 0 
            ? 'bg-red-600 hover:bg-red-700 text-white' 
            : 'bg-gray-300 text-gray-600'
        }`}
      >
        <ShoppingCart className="h-6 w-6" />
        {state.items.length > 0 && (
          <span className="absolute -top-2 -left-2 bg-yellow-400 text-red-800 text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
            {state.items.reduce((total, item) => total + item.quantity, 0)}
          </span>
        )}
      </button>

      {/* Side Cart Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        dir="rtl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-red-50">
          <h2 className="text-lg font-semibold text-red-800 flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            עגלת הקניות
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-red-100 rounded-full"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-gray-500">
              <ShoppingCart className="h-12 w-12 mb-2" />
              <p>העגלה ריקה</p>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map((item) => (
                <div key={item.product.id} className="bg-gray-50 rounded-lg p-3 border">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-sm line-clamp-2 flex-1">
                      {item.product.name}
                    </h3>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-red-500 hover:text-red-700 mr-2"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(
                          item.product.id,
                          item.quantity - (item.product.unit_type === 'weight' ? 0.5 : 1)
                        )}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300"
                        disabled={item.quantity <= (item.product.unit_type === 'weight' ? 0.5 : 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      
                      <span className="text-sm font-medium min-w-[60px] text-center">
                        {item.product.unit_type === 'weight' 
                          ? `${item.quantity} ק״ג` 
                          : `${item.quantity} יח׳`}
                      </span>
                      
                      <button
                        onClick={() => updateQuantity(
                          item.product.id,
                          item.quantity + (item.product.unit_type === 'weight' ? 0.5 : 1)
                        )}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    
                    <div className="text-sm font-semibold text-green-600">
                      {formatPrice(item.product.price * item.quantity)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">סה״כ:</span>
              <span className="text-xl font-bold text-green-600">
                {formatPrice(state.total)}
              </span>
            </div>
            
            <button
              onClick={() => {
                setIsOpen(false)
                window.location.href = '/checkout'
              }}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              לתשלום
            </button>
          </div>
        )}
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}