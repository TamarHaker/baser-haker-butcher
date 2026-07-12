'use client'

import Link from 'next/link'
import { ShoppingCart, User, Menu, X, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
import { formatPrice } from '@/lib/stripe'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { state } = useCart()
  const { user, signOut, loading } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <header className="bg-red-800 text-white shadow-lg" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-white">
              בשר הקר
            </Link>
          </div>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex space-x-8 space-x-reverse">
            <Link href="/" className="hover:text-red-200 transition-colors">
              דף הבית
            </Link>
            <Link href="/products" className="hover:text-red-200 transition-colors">
              מוצרים
            </Link>
            <Link href="/categories" className="hover:text-red-200 transition-colors">
              קטגוריות
            </Link>
            <Link href="/about" className="hover:text-red-200 transition-colors">
              אודותינו
            </Link>
            <Link href="/contact" className="hover:text-red-200 transition-colors">
              צור קשר
            </Link>
          </nav>

          {/* Cart and User Icons */}
          <div className="flex items-center space-x-4 space-x-reverse">
            {/* Cart Icon with Badge and Total */}
            <Link href="/cart" className="relative group">
              <div className="flex items-center gap-2 p-2 hover:bg-red-700 rounded-lg transition-colors">
                <div className="relative">
                  <ShoppingCart className="h-6 w-6" />
                  {state.items.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-yellow-400 text-red-800 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {state.items.reduce((total, item) => total + item.quantity, 0)}
                    </span>
                  )}
                </div>
                {state.items.length > 0 && (
                  <div className="hidden md:block text-sm">
                    <div className="font-medium">{formatPrice(state.total)}</div>
                    <div className="text-xs text-red-200">
                      {state.items.reduce((total, item) => total + item.quantity, 0)} מוצרים
                    </div>
                  </div>
                )}
              </div>
            </Link>

            {/* User Icon */}
            {!loading && (
              <div className="relative">
                {user ? (
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <span className="hidden md:block text-sm text-white">
                      שלום, {user.user_metadata?.full_name || user.email}
                    </span>
                    <button
                      onClick={handleSignOut}
                      className="p-2 hover:bg-red-700 rounded-full transition-colors"
                      title="התנתק"
                    >
                      <LogOut className="h-6 w-6" />
                    </button>
                  </div>
                ) : (
                  <Link href="/login" className="p-2 hover:bg-red-700 rounded-full transition-colors">
                    <User className="h-6 w-6" />
                  </Link>
                )}
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 hover:bg-red-700 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-2 border-t border-red-700">
            <div className="flex flex-col space-y-2">
              <Link 
                href="/" 
                className="block py-2 px-4 hover:bg-red-700 rounded transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                דף הבית
              </Link>
              <Link 
                href="/products" 
                className="block py-2 px-4 hover:bg-red-700 rounded transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                מוצרים
              </Link>
              <Link 
                href="/categories" 
                className="block py-2 px-4 hover:bg-red-700 rounded transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                קטגוריות
              </Link>
              <Link 
                href="/about" 
                className="block py-2 px-4 hover:bg-red-700 rounded transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                אודותינו
              </Link>
              <Link 
                href="/contact" 
                className="block py-2 px-4 hover:bg-red-700 rounded transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                צור קשר
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}