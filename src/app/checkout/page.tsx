'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, CreditCard, Lock, User, Mail, Phone, MapPin, Building } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
import { formatPrice } from '@/lib/stripe'

export default function CheckoutPage() {
  const { state, dispatch } = useCart()
  const { user, loading } = useAuth()
  const router = useRouter()
  const [step, setStep] = useState(1) // 1: Contact Info, 2: Payment
  const [formData, setFormData] = useState({
    // Contact Information
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    
    // Payment Information
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  })

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user && state.items.length > 0) {
      router.push('/login')
    }
  }, [user, loading, router, state.items.length])

  // Pre-fill form with user data
  useEffect(() => {
    if (user && user.user_metadata) {
      setFormData(prev => ({
        ...prev,
        fullName: user.user_metadata.full_name || '',
        email: user.email || '',
        phone: user.user_metadata.phone || '',
        address: user.user_metadata.address || ''
      }))
    }
  }, [user])

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">טוען...</p>
        </div>
      </div>
    )
  }

  // Redirect to login if not authenticated
  if (!user && state.items.length > 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">נדרשת התחברות</h1>
          <p className="text-gray-600 mb-6">כדי להמשיך בתהליך ההזמנה, עליך להתחבר או להירשם</p>
          <Link
            href="/login"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
          >
            התחבר עכשיו
          </Link>
        </div>
      </div>
    )
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else {
      // TODO: Process payment
      console.log('Processing payment...', formData)
    }
  }

  const isStep1Valid = () => {
    return formData.fullName && formData.email && formData.phone && formData.address
  }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">העגלה ריקה</h1>
          <p className="text-gray-600 mb-6">לא ניתן להמשיך לתשלום עם עגלה ריקה</p>
          <Link
            href="/products"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
          >
            <ArrowLeft className="ml-2 h-5 w-5" />
            חזור לקנייה
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              {/* Step 1 */}
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                step >= 1 ? 'bg-red-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                1
              </div>
              <div className="mr-3 ml-3">
                <span className={`text-sm font-medium ${step >= 1 ? 'text-red-600' : 'text-gray-500'}`}>
                  פרטי משלוח
                </span>
              </div>
              
              {/* Divider */}
              <div className={`w-16 h-1 ${step >= 2 ? 'bg-red-600' : 'bg-gray-300'}`}></div>
              
              {/* Step 2 */}
              <div className="mr-3 ml-3">
                <span className={`text-sm font-medium ${step >= 2 ? 'text-red-600' : 'text-gray-500'}`}>
                  תשלום
                </span>
              </div>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                step >= 2 ? 'bg-red-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                2
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            {step === 1 ? (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">פרטי משלוח</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      שם מלא
                    </label>
                    <div className="relative">
                      <User className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="block w-full pr-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                        placeholder="הכנס שם מלא"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      אימייל
                    </label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="block w-full pr-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                        placeholder="הכנס כתובת אימייל"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      טלפון
                    </label>
                    <div className="relative">
                      <Phone className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="block w-full pr-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                        placeholder="הכנס מספר טלפון"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      כתובת מלאה
                    </label>
                    <div className="relative">
                      <MapPin className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                        className="block w-full pr-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                        placeholder="רחוב, מספר בית, דירה"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        עיר
                      </label>
                      <div className="relative">
                        <Building className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          className="block w-full pr-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                          placeholder="עיר"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        מיקוד
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                        placeholder="מיקוד"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!isStep1Valid()}
                    className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    המשך לתשלום
                  </button>
                </form>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">פרטי תשלום</h2>
                  <button
                    onClick={() => setStep(1)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    ← עדכן פרטי משלוח
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      מספר כרטיס אשראי
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        name="cardNumber"
                        required
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        className="block w-full pr-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        תוקף
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        required
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        required
                        value={formData.cvv}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      שם בעל הכרטיס
                    </label>
                    <div className="relative">
                      <User className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        name="cardholderName"
                        required
                        value={formData.cardholderName}
                        onChange={handleInputChange}
                        className="block w-full pr-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                        placeholder="שם כפי שמופיע על הכרטיס"
                      />
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Lock className="h-4 w-4 text-green-600 ml-2" />
                      <span className="text-sm text-gray-600">התשלום מאובטח ומוצפן</span>
                    </div>
                    <p className="text-xs text-gray-500">
                      פרטי כרטיס האשראי שלך מוגנים באמצעות הצפנה מתקדמת
                    </p>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg mb-4">
                    <div className="flex items-center mb-2">
                      <div className="h-4 w-4 bg-yellow-400 rounded-full ml-2"></div>
                      <span className="text-sm font-medium text-yellow-800">חשוב לדעת</span>
                    </div>
                    <p className="text-sm text-yellow-700">
                      המוכר יבדוק את המוצרים ויסמן V או X ליד כל מוצר. התשלום יהיה רק על מוצרים שקיבלו V.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <Lock className="h-4 w-4 text-green-600 ml-2" />
                      <span className="text-sm text-gray-600">התשלום מאובטח ומוצפן</span>
                    </div>
                    <p className="text-xs text-gray-500">
                      פרטי כרטיס האשראי שלך מוגנים באמצעות הצפנה מתקדמת
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
                  >
                    <Lock className="ml-2 h-4 w-4" />
                    שמור פרטי תשלום
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-md p-6 h-fit sticky top-4">
            <h3 className="text-xl font-semibold mb-4">סיכום ההזמנה</h3>

            <div className="space-y-4 mb-6">
              {state.items.map((item) => (
                <div key={item.product.id} className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{item.product.name}</h4>
                    <p className="text-sm text-gray-500">
                      {item.quantity} {item.product.unit_type === 'weight' ? 'ק״ג' : 'יח׳'} × {formatPrice(item.product.price)}
                    </p>
                  </div>
                  <span className="font-medium text-gray-900">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">סכום ביניים:</span>
                <span>{formatPrice(state.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">משלוח:</span>
                <span className="text-green-600">חינם</span>
              </div>
              <div className="flex justify-between text-lg font-semibold border-t pt-2">
                <span>סה״כ:</span>
                <span className="text-red-600">{formatPrice(state.total)}</span>
              </div>
            </div>

            {step === 1 && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">איך זה עובד:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• המוכר יבדוק את המוצרים ויסמן V או X</li>
                  <li>• התשלום יהיה רק על מוצרים שקיבלו V</li>
                  <li>• תקבל מייל עם פירוט מה שקיבלת ושילמת</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}