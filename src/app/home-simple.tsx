import Link from 'next/link'
import { ShoppingCart, Star, Shield, Truck } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-800 to-red-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            בשר הקר
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            קצביית כשרה מובחרת עם 150+ מוצרי בשר, עוף ומזון קפוא איכותיים
          </p>
          <Link 
            href="/products" 
            className="inline-flex items-center bg-yellow-500 text-red-800 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-yellow-400 transition-colors"
          >
            <ShoppingCart className="ml-2" size={24} />
            ראה מוצרים
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            למה לבחור בנו?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">איכות מעולה</h3>
              <p className="text-gray-600">
                בשר טרי ואיכותי מהמקורות הטובים ביותר
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">6 הכשרות מהודרות</h3>
              <p className="text-gray-600">
                שארית ישראל, נויברט, בד"ץ ועוד
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">משלוח מהיר</h3>
              <p className="text-gray-600">
                הזמנה פשוטה ומשלוח מהיר עד הבית
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            הקטגוריות שלנו
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <Link href="/products?category=1" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
              <div className="text-4xl mb-3">🥩</div>
              <h3 className="font-semibold">בשר</h3>
            </Link>
            <Link href="/products?category=2" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
              <div className="text-4xl mb-3">🐔</div>
              <h3 className="font-semibold">עוף</h3>
            </Link>
            <Link href="/products?category=3" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
              <div className="text-4xl mb-3">🦃</div>
              <h3 className="font-semibold">הודו</h3>
            </Link>
            <Link href="/products?category=4" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
              <div className="text-4xl mb-3">❄️</div>
              <h3 className="font-semibold">מוצרי קירור</h3>
            </Link>
            <Link href="/products?category=5" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
              <div className="text-4xl mb-3">🐟</div>
              <h3 className="font-semibold">דגים</h3>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-red-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            מוכנים להתחיל?
          </h2>
          <p className="text-xl mb-8">
            עיינו במגוון המוצרים שלנו והזמינו עכשיו
          </p>
          <Link 
            href="/products" 
            className="inline-flex items-center bg-yellow-500 text-red-800 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-yellow-400 transition-colors"
          >
            התחל לקנות עכשיו
          </Link>
        </div>
      </section>
    </div>
  )
}