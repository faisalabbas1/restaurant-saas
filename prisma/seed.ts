import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo restaurant
  const restaurant = await prisma.restaurant.upsert({
    where: { id: 'demo-restaurant-1' },
    update: {},
    create: {
      id: 'demo-restaurant-1',
      name: 'Bella Italia Restaurant',
      description:
        'Authentic Italian cuisine with a modern twist. Fresh ingredients, traditional recipes, and exceptional service.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
      address: '123 Main Street, New York, NY 10001',
      phone: '+1 (555) 123-4567',
      email: 'info@bellaitalia.com',
    },
  })

  console.log('✅ Created restaurant:', restaurant.name)

  // Create products
  const products = [
    {
      name: 'Margherita Pizza',
      description:
        'Classic pizza with fresh mozzarella, tomato sauce, and basil',
      price: 14.99,
      category: 'Pizza',
      image:
        'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
      isAvailable: true,
    },
    {
      name: 'Pepperoni Pizza',
      description: 'Traditional pepperoni pizza with mozzarella cheese',
      price: 16.99,
      category: 'Pizza',
      image:
        'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
      isAvailable: true,
    },
    {
      name: 'Caesar Salad',
      description:
        'Fresh romaine lettuce with Caesar dressing, croutons, and parmesan',
      price: 12.99,
      category: 'Salads',
      image:
        'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
      isAvailable: true,
    },
    {
      name: 'Spaghetti Carbonara',
      description:
        'Creamy pasta with bacon, eggs, parmesan cheese, and black pepper',
      price: 18.99,
      category: 'Pasta',
      image:
        'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
      isAvailable: true,
    },
    {
      name: 'Lasagna',
      description:
        'Layered pasta with meat sauce, ricotta, and mozzarella cheese',
      price: 19.99,
      category: 'Pasta',
      image:
        'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400',
      isAvailable: true,
    },
    {
      name: 'Chicken Parmesan',
      description:
        'Breaded chicken breast with marinara sauce and melted mozzarella',
      price: 22.99,
      category: 'Main Course',
      image:
        'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
      isAvailable: true,
    },
    {
      name: 'Tiramisu',
      description: 'Classic Italian dessert with coffee and mascarpone',
      price: 8.99,
      category: 'Desserts',
      image:
        'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
      isAvailable: true,
    },
    {
      name: 'Cannoli',
      description: 'Crispy shells filled with sweet ricotta cream',
      price: 7.99,
      category: 'Desserts',
      image:
        'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
      isAvailable: true,
    },
    {
      name: 'Garlic Bread',
      description: 'Fresh baked bread with garlic butter and herbs',
      price: 6.99,
      category: 'Appetizers',
      image:
        'https://images.unsplash.com/photo-1572441713132-51c75654db73?w=400',
      isAvailable: true,
    },
    {
      name: 'Minestrone Soup',
      description: 'Traditional Italian vegetable soup',
      price: 9.99,
      category: 'Soups',
      image:
        'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400',
      isAvailable: true,
    },
    {
      name: 'Ravioli',
      description: 'Stuffed pasta with ricotta and spinach, served with marinara',
      price: 17.99,
      category: 'Pasta',
      image:
        'https://images.unsplash.com/photo-1563379091339-03246963d19a?w=400',
      isAvailable: true,
    },
    {
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with a molten center, served with vanilla ice cream',
      price: 9.99,
      category: 'Desserts',
      image:
        'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
      isAvailable: true,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: {
        id: `product-${product.name.toLowerCase().replace(/\s+/g, '-')}`,
      },
      update: {},
      create: {
        id: `product-${product.name.toLowerCase().replace(/\s+/g, '-')}`,
        restaurantId: restaurant.id,
        ...product,
      },
    })
  }

  console.log(`✅ Created ${products.length} products`)
  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
