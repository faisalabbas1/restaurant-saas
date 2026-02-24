import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { items, total, customerInfo, paymentIntentId } = await request.json()

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'No items provided' }, { status: 400 })
    }

    if (!customerInfo.name || !customerInfo.email) {
      return NextResponse.json(
        { error: 'Customer information required' },
        { status: 400 }
      )
    }

    // Get the first restaurant (for MVP, we assume one restaurant)
    const restaurant = await prisma.restaurant.findFirst()

    if (!restaurant) {
      return NextResponse.json(
        { error: 'No restaurant found' },
        { status: 404 }
      )
    }

    // Create order with items
    const order = await prisma.order.create({
      data: {
        restaurantId: restaurant.id,
        customerName: customerInfo.name,
        customerEmail: customerInfo.email,
        customerPhone: customerInfo.phone || null,
        totalAmount: total,
        status: 'paid',
        stripePaymentIntentId: paymentIntentId,
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    return NextResponse.json({ order }, { status: 201 })
  } catch (error: any) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    )
  }
}
