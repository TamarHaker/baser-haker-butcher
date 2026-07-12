import { formatPrice } from '@/lib/stripe'

interface EmailItem {
  name: string
  quantity: number
  unit: string
  price: number
  total: number
}

interface OrderCompletionEmailProps {
  orderId: string
  customerName: string
  approvedItems: EmailItem[]
  rejectedItems: string[]
  totalPaid: number
}

export default function OrderCompletionEmail({ 
  orderId, 
  customerName, 
  approvedItems, 
  rejectedItems, 
  totalPaid 
}: OrderCompletionEmailProps) {
  return (
    <div className="max-w-2xl mx-auto bg-white p-8 font-sans" dir="rtl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">בשר הקר - קצבייה</h1>
        <p className="text-gray-600">תודה על ההזמנה!</p>
      </div>

      {/* Order Info */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h2 className="text-lg font-semibold mb-2">פרטי הזמנה</h2>
        <p><strong>מספר הזמנה:</strong> #{orderId}</p>
        <p><strong>שם הלקוח:</strong> {customerName}</p>
        <p><strong>תאריך:</strong> {new Date().toLocaleDateString('he-IL')}</p>
      </div>

      {/* Approved Items */}
      {approvedItems.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-green-800">מוצרים שקיבלת:</h3>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-green-50">
                <tr>
                  <th className="px-4 py-2 text-right">מוצר</th>
                  <th className="px-4 py-2 text-center">כמות</th>
                  <th className="px-4 py-2 text-center">מחיר ליחידה</th>
                  <th className="px-4 py-2 text-center">סה"כ</th>
                </tr>
              </thead>
              <tbody>
                {approvedItems.map((item, index) => (
                  <tr key={index} className="border-t">
                    <td className="px-4 py-2 font-medium">{item.name}</td>
                    <td className="px-4 py-2 text-center">{item.quantity} {item.unit}</td>
                    <td className="px-4 py-2 text-center">{formatPrice(item.price)}</td>
                    <td className="px-4 py-2 text-center font-semibold">{formatPrice(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Rejected Items */}
      {rejectedItems.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-red-800">מוצרים שלא היו זמינים:</h3>
          <div className="bg-red-50 p-4 rounded-lg">
            <ul className="list-disc list-inside space-y-1">
              {rejectedItems.map((item, index) => (
                <li key={index} className="text-red-700">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Total */}
      <div className="border-t pt-4 mb-6">
        <div className="flex justify-between items-center text-xl font-bold">
          <span>סה"כ שולם:</span>
          <span className="text-green-600">{formatPrice(totalPaid)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-gray-600 text-sm">
        <p>תודה שבחרת בבשר הקר!</p>
        <p>לשאלות ובירורים: 03-1234567</p>
      </div>
    </div>
  )
}