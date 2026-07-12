import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Shield } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-red-400">בשר הקר</h3>
            <p className="text-gray-300">
              קצביית כשרה מובחרת המציעה בשר איכותי ומוצרי מזון טריים עם הכשר מהודר.
            </p>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Shield className="h-5 w-5 text-red-400" />
              <span className="text-sm text-gray-300">כשר למהדרין</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">קישורים מהירים</h4>
            <div className="space-y-2">
              <Link href="/products" className="block text-gray-300 hover:text-red-400 transition-colors">
                כל המוצרים
              </Link>
              <Link href="/categories" className="block text-gray-300 hover:text-red-400 transition-colors">
                קטגוריות
              </Link>
              <Link href="/orders" className="block text-gray-300 hover:text-red-400 transition-colors">
                הזמנות קודמות
              </Link>
              <Link href="/about" className="block text-gray-300 hover:text-red-400 transition-colors">
                אודותינו
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">יצירת קשר</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Phone className="h-5 w-5 text-red-400" />
                <span className="text-gray-300">03-1234567</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <Mail className="h-5 w-5 text-red-400" />
                <span className="text-gray-300">info@basar-haker.co.il</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <MapPin className="h-5 w-5 text-red-400" />
                <span className="text-gray-300">רחוב הרצל 123, תל אביב</span>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">שעות פעילות</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-300">א׳-ה׳:</span>
                <span className="text-gray-300">08:00-19:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">ו׳:</span>
                <span className="text-gray-300">08:00-14:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">ש׳:</span>
                <span className="text-gray-300">סגור</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse mt-4">
                <Clock className="h-4 w-4 text-red-400" />
                <span className="text-xs text-gray-400">משלוחים עד 18:00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Kosher Certifications */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap justify-center items-center space-x-6 space-x-reverse">
            <h5 className="text-sm font-semibold text-gray-400 mb-2 w-full text-center">הכשרות מהודרות:</h5>
            <span className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300">שארית ישראל</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300">נויברט</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300">בד״ץ העדה החרדית</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300">קהילות</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300">רובין</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300">לנדאו</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} בשר הקר. כל הזכויות שמורות.
          </p>
        </div>
      </div>
    </footer>
  )
}