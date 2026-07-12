'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement form submission
    console.log('Form submitted:', formData)
    // Show success message
    alert('ההודעה נשלחה בהצלחה! נחזור אליכם בהקדם.')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Hero Section */}
      <div className="bg-red-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-6">צור קשר</h1>
          <p className="text-xl text-red-100">
            אנחנו כאן כדי לעזור לכם. יש שאלה? רוצים לבצע הזמנה מיוחדת? פנו אלינו!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">שלחו לנו הודעה</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    שם מלא *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                    placeholder="הכנס שם מלא"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    טלפון *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                    placeholder="050-1234567"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  אימייל *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  נושא *
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">בחר נושא</option>
                  <option value="order">שאלה לגבי הזמנה</option>
                  <option value="products">שאלה לגבי מוצרים</option>
                  <option value="delivery">שאלה לגבי משלוח</option>
                  <option value="kashrut">שאלה לגבי כשרות</option>
                  <option value="pricing">שאלה לגבי מחירים</option>
                  <option value="complaint">תלונה</option>
                  <option value="compliment">החמאה</option>
                  <option value="other">אחר</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  הודעה *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500"
                  placeholder="כתוב כאן את ההודעה שלך..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
              >
                <Send className="ml-2 h-4 w-4" />
                שלח הודעה
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">פרטי התקשרות</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-3 space-x-reverse">
                  <Phone className="h-6 w-6 text-red-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900">טלפון</h4>
                    <p className="text-gray-600">03-1234567 (קו ראשי)</p>
                    <p className="text-gray-600">050-9876543 (סלולרי)</p>
                    <p className="text-sm text-gray-500 mt-1">
                      זמינים לשיחות בשעות הפעילות
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 space-x-reverse">
                  <Mail className="h-6 w-6 text-red-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900">אימייל</h4>
                    <p className="text-gray-600">info@basar-haker.co.il</p>
                    <p className="text-gray-600">orders@basar-haker.co.il (הזמנות)</p>
                    <p className="text-sm text-gray-500 mt-1">
                      נחזור אליכם תוך 24 שעות
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 space-x-reverse">
                  <MapPin className="h-6 w-6 text-red-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900">כתובת</h4>
                    <p className="text-gray-600">רחוב הרצל 123</p>
                    <p className="text-gray-600">תל אביב, ישראל</p>
                    <p className="text-sm text-gray-500 mt-1">
                      ליד תחנת האוטובוס המרכזית
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">שעות פעילות</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">ימים א׳-ה׳:</span>
                  <span className="text-gray-600">08:00-19:00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">יום ו׳:</span>
                  <span className="text-gray-600">08:00-14:00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">שבת:</span>
                  <span className="text-gray-600">סגור</span>
                </div>
                <div className="flex items-center justify-between border-t pt-3">
                  <span className="font-medium text-gray-900">הזמנות מקוונות:</span>
                  <span className="text-green-600">24/7</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start space-x-2 space-x-reverse">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-800 font-medium">
                      הערה חשובה:
                    </p>
                    <p className="text-sm text-blue-700">
                      משלוחים מתבצעים עד שעה 18:00. הזמנות שמתקבלות אחרי השעה 16:00 
                      יטופלו ביום העבודה הבא.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-900 text-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-bold mb-6">פעולות מהירות</h3>
              
              <div className="space-y-4">
                <a
                  href="tel:031234567"
                  className="block w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors text-center"
                >
                  התקשר עכשיו
                </a>
                
                <a
                  href="https://wa.me/972509876543"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors text-center"
                >
                  שלח וואטסאפ
                </a>
                
                <a
                  href="mailto:info@basar-haker.co.il"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors text-center"
                >
                  שלח אימייל
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">שאלות נפוצות</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">איך מבצעים הזמנה?</h4>
                <p className="text-gray-600 text-sm">
                  ניתן להזמין דרך האתר 24/7, או לשלוח וואטסאפ, או להתקשר במהלך שעות הפעילות.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">מה זמן המשלוח?</h4>
                <p className="text-gray-600 text-sm">
                  משלוח באותו היום להזמנות עד 16:00. משלוח חינם מעל ₪200.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">איך יודעים שהמוצר כשר?</h4>
                <p className="text-gray-600 text-sm">
                  כל מוצר מסומן עם ההכשר שלו. אנחנו עובדים רק עם הכשרות מהודרות.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">מה קורה אם המוצר לא זמין?</h4>
                <p className="text-gray-600 text-sm">
                  המוכר יציע חלופה דומה או יבטל את המוצר מההזמנה עם עדכון המחיר.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}