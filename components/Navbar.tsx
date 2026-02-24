'use client'

import Link from 'next/link'
import { useCartStore } from '@/store/cart-store'
import { ShoppingCart } from 'lucide-react'

export function Navbar() {
  const itemCount = useCartStore((state) => state.getItemCount())

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            Restaurant SaaS
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/shop"
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Shop
            </Link>
            <Link
              href="/checkout"
              className="relative text-gray-700 hover:text-primary-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
