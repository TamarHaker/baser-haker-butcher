import Link from 'next/link'
import { Shield, Award, Clock, Users, Phone, Mail, MapPin } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Hero Section */}
      <div className="bg-red-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-6">אודות בשר הקר</h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto">
            משפחת בשר הקר פועלת כבר עשרות שנים בתחום הקצבות הכשרה, 
            ומתמחה במתן שירות אישי ומוצרים איכותיים ללקוחותיה הנאמנים
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Our Story */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">הסיפור שלנו</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  קצביית "בשר הקר" הוקמה על ידי משפחת כהן ב-1985, מתוך חזון לספק לקהילה 
                  הכשרה בשר ומוצרי מזון באיכות הגבוהה ביותר ובשירות מעולה.
                </p>
                <p>
                  במשך השנים רכשנו מוניטין של אמינות, איכות ושירות אישי. אנחנו גאים 
                  בקשרים הארוכים עם לקוחותינו ובאמון שהם נותנים בנו דור אחר דור.
                </p>
                <p>
                  כיום, עם המעבר לעידן הדיגיטלי, אנחנו שמחים להציע שירות הזמנות מקוון 
                  שמאפשר ללקוחותינו ליהנות מהנוחות של הזמנה מהבית עם אותה איכות ושירות 
                  אישי שמאפיינים אותנו.
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-red-600 mb-2">39</div>
                  <div className="text-sm text-gray-600">שנות ניסיון</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-600 mb-2">5000+</div>
                  <div className="text-sm text-gray-600">לקוחות מרוצים</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-600 mb-2">150+</div>
                  <div className="text-sm text-gray-600">מוצרים איכותיים</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-600 mb-2">6</div>
                  <div className="text-sm text-gray-600">הכשרות מהודרות</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">הערכים שלנו</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">כשרות מהודרת</h3>
              <p className="text-gray-600">
                כל המוצרים שלנו עוברים בדיקה קפדנית ועומדים בתקני הכשרות הגבוהים ביותר
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">איכות מעולה</h3>
              <p className="text-gray-600">
                אנחנו בוחרים רק את המוצרים הטובים ביותר ממקורות מהימנים ובדוקים
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">שירות מהיר</h3>
              <p className="text-gray-600">
                משלוח מהיר ואמין עד הבית בשעות נוחות עבורכם
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">שירות אישי</h3>
              <p className="text-gray-600">
                יחס אישי ומקצועי לכל לקוח עם תשומת לב לצרכים הייחודיים
              </p>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">ההכשרות שלנו</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                'שארית ישראל',
                'נויברט',
                'בד"ץ העדה החרדית',
                'קהילות',
                'רובין',
                'לנדאו'
              ].map((cert, index) => (
                <div key={index} className="text-center">
                  <div className="bg-gray-100 rounded-lg p-4 mb-3">
                    <Shield className="h-8 w-8 text-gray-600 mx-auto" />
                  </div>
                  <h4 className="font-medium text-gray-900">{cert}</h4>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 mt-8">
              כל ההכשרות שלנו מעודכנות ובתוקף, ואנחנו מקפידים על הליך בדיקה קבוע
            </p>
          </div>
        </section>

        {/* Contact Info */}
        <section className="bg-gray-900 text-white rounded-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-8">בואו נכיר</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Phone className="h-8 w-8 mx-auto mb-4 text-red-400" />
              <h3 className="text-xl font-semibold mb-2">טלפון</h3>
              <p className="text-gray-300">03-1234567</p>
              <p className="text-gray-300">050-9876543</p>
            </div>

            <div>
              <Mail className="h-8 w-8 mx-auto mb-4 text-red-400" />
              <h3 className="text-xl font-semibold mb-2">אימייל</h3>
              <p className="text-gray-300">info@basar-haker.co.il</p>
              <p className="text-gray-300">orders@basar-haker.co.il</p>
            </div>

            <div>
              <MapPin className="h-8 w-8 mx-auto mb-4 text-red-400" />
              <h3 className="text-xl font-semibold mb-2">כתובת</h3>
              <p className="text-gray-300">רחוב הרצל 123</p>
              <p className="text-gray-300">תל אביב, ישראל</p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-white hover:bg-gray-50 transition-colors"
            >
              צור קשר עכשיו
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}