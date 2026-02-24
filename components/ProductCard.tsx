'use client'

import { useCartStore } from '@/store/cart-store'
import { Plus } from 'lucide-react'

interface ProductCardProps {
  product: {
    id: string
    name: string
    description: string | null
    price: number
    image: string | null
    category: string | null
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image || undefined,
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
      {product.image && (
        <div className="h-48 bg-gray-200 relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-2">
          {product.category && (
            <span className="text-xs text-primary-600 font-medium uppercase">
              {product.category}
            </span>
          )}
        </div>
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        {product.description && (
          <p className="text-gray-600 mb-4 text-sm flex-grow">
            {product.description}
          </p>
        )}
        <div className="flex justify-between items-center mt-auto">
          <span className="text-2xl font-bold text-primary-600">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
