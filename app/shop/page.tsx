import { prisma } from '@/lib/prisma'
import { ProductCard } from '@/components/ProductCard'

export default async function ShopPage() {
  const restaurant = await prisma.restaurant.findFirst({
    include: {
      products: {
        where: { isAvailable: true },
        orderBy: { createdAt: 'desc' },
      },
    },
  })

  if (!restaurant) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">No Restaurant Found</h1>
        <p className="text-gray-600">
          Please run the seed script to populate the database.
        </p>
      </div>
    )
  }

  const categories = Array.from(
    new Set(restaurant.products.map((p) => p.category).filter(Boolean))
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{restaurant.name} Menu</h1>
        <p className="text-gray-600">
          {restaurant.products.length} items available
        </p>
      </div>

      {categories.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {restaurant.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {restaurant.products.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-600 text-lg">No products available yet.</p>
        </div>
      )}
    </div>
  )
}
