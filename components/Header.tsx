'use client'

import Link from 'next/link'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/contexts/CartContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { state } = useCart()

  const itemCount = state.items.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="bg-red-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* לוגו */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">🥩</div>
            <div className="text-xl font-bold">בשר הקר</div>
          </Link>

          {/* תפריט דסקטופ */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-red-200 transition-colors">
              בית
            </Link>
            <Link href="/products" className="hover:text-red-200 transition-colors">
              מוצרים
            </Link>
            <Link href="/about" className="hover:text-red-200 transition-colors">
              אודותינו
            </Link>
            <Link href="/contact" className="hover:text-red-200 transition-colors">
              צור קשר
            </Link>
          </nav>

          {/* עגלת קניות */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative hover:text-red-200 transition-colors">
              <ShoppingCart size={24} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-red-800 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* כפתור תפריט נייד */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* תפריט נייד */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-red-700">
            <nav className="flex flex-col space-y-2">
              <Link 
                href="/" 
                className="py-2 hover:text-red-200 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                בית
              </Link>
              <Link 
                href="/products" 
                className="py-2 hover:text-red-200 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                מוצרים
              </Link>
              <Link 
                href="/about" 
                className="py-2 hover:text-red-200 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                אודותינו
              </Link>
              <Link 
                href="/contact" 
                className="py-2 hover:text-red-200 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                צור קשר
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}