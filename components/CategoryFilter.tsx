'use client'

import { Category, Kashrut } from '@/lib/types'

interface CategoryFilterProps {
  categories: Category[]
  kashrut: Kashrut[]
  selectedCategory: string
  selectedKashrut: string
  searchTerm: string
  onCategoryChange: (category: string) => void
  onKashrutChange: (kashrut: string) => void
  onSearchChange: (search: string) => void
}

export default function CategoryFilter({
  categories,
  kashrut,
  selectedCategory,
  selectedKashrut,
  searchTerm,
  onCategoryChange,
  onKashrutChange,
  onSearchChange
}: CategoryFilterProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">סינון מוצרים</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* חיפוש */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            חיפוש מוצר
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="הקלד שם מוצר..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          />
        </div>

        {/* קטגוריה */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            קטגוריה
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">כל הקטגוריות</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id.toString()}>
                {category.name_hebrew}
              </option>
            ))}
          </select>
        </div>

        {/* הכשר */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            הכשר
          </label>
          <select
            value={selectedKashrut}
            onChange={(e) => onKashrutChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">כל ההכשרות</option>
            {kashrut.map((k) => (
              <option key={k.id} value={k.id.toString()}>
                {k.symbol} - {k.name_hebrew}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* כפתור איפוס */}
      <div className="mt-4">
        <button
          onClick={() => {
            onCategoryChange('')
            onKashrutChange('')
            onSearchChange('')
          }}
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
        >
          איפוס מסננים
        </button>
      </div>
    </div>
  )
}