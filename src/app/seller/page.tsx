'use client'

import { useState, useEffect } from 'react'
import { Check, X, Edit2, Filter, Clock, CheckCircle, XCircle } from 'lucide-react'
import { formatPrice } from '@/lib/stripe'

// Mock data for orders
interface OrderItem {
  id: string
  product_name: string
  unit_type: 'weight' | 'package'
  requested_quantity: number
  unit_price: number
  seller_approved: boolean | null
  actual_quantity?: number
  seller_notes?: string
}

interface Order {
  id: string
  customer_name: string
  customer_phone: string
  customer_address: string
  status: 'pending' | 'processing' | 'completed' | 'cancelled'
  created_at: string
  total_amount: number
  items: OrderItem[]
}

const mockOrders: Order[] = [
  {
    id: '1',
    customer_name: 'יוסי כהן',
    customer_phone: '050-1234567',
    customer_address: 'רחוב הרצל 15, תל אביב',
    status: 'pending',
    created_at: '2024-01-15T10:30:00Z',
    total_amount: 250.50,
    items: [
      {
        id: '1a',
        product_name: 'אנטריקוט אצבעות',
        unit_type: 'weight',
        requested_quantity: 1.2,
        unit_price: 91.00,
        seller_approved: null
      },
      {
        id: '1b',
        product_name: 'המבורגר בקר',
        unit_type: 'package',
        requested_quantity: 2,
        unit_price: 23.50,
        seller_approved: null
      }
    ]
  },
  {
    id: '2',
    customer_name: 'רחל לוי',
    customer_phone: '052-9876543',
    customer_address: 'שדרות ירושלים 42, חיפה',
    status: 'processing',
    created_at: '2024-01-15T09:15:00Z',
    total_amount: 180.00,
    items: [
      {
        id: '2a',
        product_name: 'שניצל אמיתי גלאט עוף',
        unit_type: 'package',
        requested_quantity: 3,
        unit_price: 51.00,
        seller_approved: true,
        actual_quantity: 3
      },
      {
        id: '2b',
        product_name: 'לשון',
        unit_type: 'weight',
        requested_quantity: 0.8,
        unit_price: 125.90,
        seller_approved: true,
        actual_quantity: 0.7,
        seller_notes: 'חתיכה קטנה יותר'
      }
    ]
  }
]

export default function SellerDashboard() {
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [filter, setFilter] = useState<'all' | 'pending' | 'processing' | 'completed'>('all')
  const [editingItem, setEditingItem] = useState<string | null>(null)
  const [editValues, setEditValues] = useState<{ quantity: string; notes: string }>({ quantity: '', notes: '' })

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true
    return order.status === filter
  })

  const pendingOrdersCount = orders.filter(order => order.status === 'pending').length

  const handleItemApproval = (orderId: string, itemId: string, approved: boolean) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId
          ? {
              ...order,
              items: order.items.map(item =>
                item.id === itemId
                  ? { 
                      ...item, 
                      seller_approved: approved,
                      actual_quantity: approved ? item.requested_quantity : undefined
                    }
                  : item
              )
            }
          : order
      )
    )
  }

  const startEditing = (itemId: string, currentQuantity: number, currentNotes: string = '') => {
    setEditingItem(itemId)
    setEditValues({ quantity: currentQuantity.toString(), notes: currentNotes })
  }

  const saveEdit = (orderId: string, itemId: string) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId
          ? {
              ...order,
              items: order.items.map(item =>
                item.id === itemId
                  ? {
                      ...item,
                      actual_quantity: parseFloat(editValues.quantity),
                      seller_notes: editValues.notes,
                      seller_approved: true
                    }
                  : item
              )
            }
          : order
      )
    )
    setEditingItem(null)
    setEditValues({ quantity: '', notes: '' })
  }

  const completeOrder = (orderId: string) => {
    const order = orders.find(o => o.id === orderId)
    if (order) {
      // Send email to customer with order details
      sendOrderCompletionEmail(order)
      
      setOrders(prevOrders =>
        prevOrders.map(order =>
          order.id === orderId
            ? { ...order, status: 'completed' as const }
            : order
        )
      )
    }
  }

  const sendOrderCompletionEmail = (order: Order) => {
    const approvedItems = order.items.filter(item => item.seller_approved === true)
    const totalPaid = calculateOrderTotal(order)
    
    // This would integrate with an email service
    console.log('Sending email to customer:', {
      customerEmail: order.customer_name, // In real app, get email from customer data
      orderId: order.id,
      approvedItems: approvedItems.map(item => ({
        name: item.product_name,
        quantity: item.actual_quantity || item.requested_quantity,
        unit: item.unit_type === 'weight' ? 'ק״ג' : 'יח׳',
        price: item.unit_price,
        total: (item.actual_quantity || item.requested_quantity) * item.unit_price
      })),
      totalPaid,
      rejectedItems: order.items.filter(item => item.seller_approved === false).map(item => item.product_name)
    })
    
    alert(`נשלח מייל ללקוח עם פירוט ההזמנה\nסה״כ שולם: ${formatPrice(totalPaid)}`)
  }

  const isOrderReady = (order: Order) => {
    return order.items.every(item => item.seller_approved !== null)
  }

  const calculateOrderTotal = (order: Order) => {
    return order.items.reduce((total, item) => {
      if (item.seller_approved === true) {
        const quantity = item.actual_quantity !== undefined ? item.actual_quantity : item.requested_quantity
        return total + (quantity * item.unit_price)
      }
      return total
    }, 0)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ממשק מוכר</h1>
          <p className="text-lg text-gray-600 mb-4">
            ניהול הזמנות ועדכון מלאי
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-2">
              <div className="h-4 w-4 bg-blue-500 rounded-full ml-2"></div>
              <span className="font-medium text-blue-900">איך לעבד עם הזמנות:</span>
            </div>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>בדוק כל מוצר בהזמנה וסמן V (יש) או X (אין)</li>
              <li>עדכן כמויות אם צריך (למשל משקל בפועל)</li>
              <li>לחץ "סיימתי" - התשלום יהיה רק על מוצרים שקיבלו V</li>
              <li>ללקוח ישלח מייל עם פירוט מה שקיבל ושילם</li>
            </ol>
          </div>

          <div className="flex gap-4 mb-6">
            <a
              href="/seller"
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
            >
              הזמנות
            </a>
            <a
              href="/seller/products"
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
            >
              ניהול מוצרים
            </a>
          </div>
          
          {/* Quick Stats */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="mr-3">
                  <p className="text-2xl font-semibold text-gray-900">{pendingOrdersCount}</p>
                  <p className="text-sm text-gray-600">ממתינות לעיבוד</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center">
                <Edit2 className="h-8 w-8 text-blue-600" />
                <div className="mr-3">
                  <p className="text-2xl font-semibold text-gray-900">
                    {orders.filter(o => o.status === 'processing').length}
                  </p>
                  <p className="text-sm text-gray-600">בעיבוד</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="mr-3">
                  <p className="text-2xl font-semibold text-gray-900">
                    {orders.filter(o => o.status === 'completed').length}
                  </p>
                  <p className="text-sm text-gray-600">הושלמו</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center">
                <div className="h-8 w-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                  ₪
                </div>
                <div className="mr-3">
                  <p className="text-2xl font-semibold text-gray-900">
                    {formatPrice(orders.reduce((sum, order) => sum + calculateOrderTotal(order), 0))}
                  </p>
                  <p className="text-sm text-gray-600">סה״כ מכירות</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 space-x-reverse">
              {[
                { key: 'all', label: 'כל ההזמנות', count: orders.length },
                { key: 'pending', label: 'ממתינות לעיבוד', count: orders.filter(o => o.status === 'pending').length },
                { key: 'processing', label: 'בעיבוד', count: orders.filter(o => o.status === 'processing').length },
                { key: 'completed', label: 'הושלמו', count: orders.filter(o => o.status === 'completed').length }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key as typeof filter)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    filter === tab.key
                      ? 'border-red-500 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className={`bg-white rounded-lg shadow-md overflow-hidden ${
                order.status === 'pending' ? 'ring-2 ring-yellow-400' : ''
              }`}
            >
              {/* Order Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      הזמנה #{order.id}
                    </h3>
                    <div className="mt-1 text-sm text-gray-500">
                      <p>{order.customer_name} • {order.customer_phone}</p>
                      <p>{order.customer_address}</p>
                      <p>{new Date(order.created_at).toLocaleString('he-IL')}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status === 'pending' && 'ממתין לעיבוד'}
                      {order.status === 'processing' && 'בעיבוד'}
                      {order.status === 'completed' && 'הושלם'}
                      {order.status === 'cancelled' && 'בוטל'}
                    </div>
                    <p className="text-lg font-semibold text-gray-900 mt-1">
                      {formatPrice(calculateOrderTotal(order))}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6">
                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-900">{item.product_name}</h4>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          {item.seller_approved === true && (
                            <div className="flex items-center bg-green-100 px-2 py-1 rounded">
                              <CheckCircle className="h-4 w-4 text-green-600 ml-1" />
                              <span className="text-sm font-medium text-green-800">מאושר</span>
                            </div>
                          )}
                          {item.seller_approved === false && (
                            <div className="flex items-center bg-red-100 px-2 py-1 rounded">
                              <XCircle className="h-4 w-4 text-red-600 ml-1" />
                              <span className="text-sm font-medium text-red-800">נדחה</span>
                            </div>
                          )}
                          {item.seller_approved === null && (
                            <div className="flex items-center bg-blue-100 px-2 py-1 rounded">
                              <Clock className="h-4 w-4 text-blue-600 ml-1" />
                              <span className="text-sm font-medium text-blue-800">לבדיקה</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Requested Quantity */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            כמות מבוקשת
                          </label>
                          <p className="text-sm text-gray-900">
                            {item.requested_quantity} {item.unit_type === 'weight' ? 'ק״ג' : 'יח׳'}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatPrice(item.unit_price)} / {item.unit_type === 'weight' ? 'ק״ג' : 'יח׳'}
                          </p>
                        </div>

                        {/* Actual Quantity */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            כמות בפועל
                          </label>
                          {editingItem === item.id ? (
                            <input
                              type="number"
                              step={item.unit_type === 'weight' ? '0.1' : '1'}
                              min="0"
                              value={editValues.quantity}
                              onChange={(e) => setEditValues(prev => ({ ...prev, quantity: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                            />
                          ) : (
                            <p className="text-sm text-gray-900">
                              {item.actual_quantity !== undefined 
                                ? `${item.actual_quantity} ${item.unit_type === 'weight' ? 'ק״ג' : 'יח׳'}`
                                : 'לא נקבע'
                              }
                            </p>
                          )}
                        </div>

                        {/* Seller Notes */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            הערות
                          </label>
                          {editingItem === item.id ? (
                            <input
                              type="text"
                              value={editValues.notes}
                              onChange={(e) => setEditValues(prev => ({ ...prev, notes: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                              placeholder="הערות למוצר..."
                            />
                          ) : (
                            <p className="text-sm text-gray-600">
                              {item.seller_notes || 'אין הערות'}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-4 flex items-center space-x-2 space-x-reverse">
                        {editingItem === item.id ? (
                          <>
                            <button
                              onClick={() => saveEdit(order.id, item.id)}
                              className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                            >
                              שמור
                            </button>
                            <button
                              onClick={() => setEditingItem(null)}
                              className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
                            >
                              ביטול
                            </button>
                          </>
                        ) : (
                          <>
                            {item.seller_approved !== true && (
                              <button
                                onClick={() => handleItemApproval(order.id, item.id, true)}
                                className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 flex items-center"
                              >
                                <Check className="h-4 w-4 ml-1" />
                                אשר
                              </button>
                            )}
                            {item.seller_approved !== false && (
                              <button
                                onClick={() => handleItemApproval(order.id, item.id, false)}
                                className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 flex items-center"
                              >
                                <X className="h-4 w-4 ml-1" />
                                דחה
                              </button>
                            )}
                            {item.seller_approved === true && (
                              <button
                                onClick={() => startEditing(item.id, item.actual_quantity || item.requested_quantity, item.seller_notes || '')}
                                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 flex items-center"
                              >
                                <Edit2 className="h-4 w-4 ml-1" />
                                עדכן
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Actions */}
                {isOrderReady(order) && order.status !== 'completed' && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-3">
                        <div>
                          <p className="text-lg font-semibold text-green-900">
                            סה״כ לתשלום: {formatPrice(calculateOrderTotal(order))}
                          </p>
                          <p className="text-sm text-green-700">
                            רק מוצרים שקיבלו V
                          </p>
                        </div>
                        <button
                          onClick={() => completeOrder(order.id)}
                          className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium text-lg shadow-lg"
                        >
                          סיימתי - בצע תשלום
                        </button>
                      </div>
                      <p className="text-xs text-green-600">
                        לאחר התשלום ישלח מייל ללקוח עם פירוט מה שקיבל ושילם
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Filter className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              אין הזמנות להצגה
            </h3>
            <p className="text-gray-600">
              לא נמצאו הזמנות בקטגוריה הנבחרת
            </p>
          </div>
        )}
      </div>
    </div>
  )
}