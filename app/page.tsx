import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function Home() {
  const restaurant = await prisma.restaurant.findFirst({
    include: {
      products: {
        where: { isAvailable: true },
        take: 6,
      },
    },
  })

  if (!restaurant) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No Restaurant Found</h1>
          <p className="text-gray-600">
            Please run the seed script to populate the database.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">{restaurant.name}</h1>
            {restaurant.description && (
              <p className="text-xl mb-8 text-primary-100">
                {restaurant.description}
              </p>
            )}
            <Link
              href="/shop"
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors inline-block"
            >
              Order Now
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {restaurant.products.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Featured Items
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {restaurant.products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {product.image && (
                    <div className="h-48 bg-gray-200 relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">
                      {product.name}
                    </h3>
                    {product.description && (
                      <p className="text-gray-600 mb-4 text-sm">
                        {product.description}
                      </p>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-primary-600">
                        ${product.price.toFixed(2)}
                      </span>
                      <Link
                        href="/shop"
                        className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition-colors"
                      >
                        View Menu
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Restaurant Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">About Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {restaurant.address && (
                <div className="text-center">
                  <div className="text-4xl mb-4">📍</div>
                  <h3 className="font-semibold mb-2">Location</h3>
                  <p className="text-gray-600">{restaurant.address}</p>
                </div>
              )}
              {restaurant.phone && (
                <div className="text-center">
                  <div className="text-4xl mb-4">📞</div>
                  <h3 className="font-semibold mb-2">Phone</h3>
                  <p className="text-gray-600">{restaurant.phone}</p>
                </div>
              )}
              {restaurant.email && (
                <div className="text-center">
                  <div className="text-4xl mb-4">✉️</div>
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-gray-600">{restaurant.email}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
