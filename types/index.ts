export interface Product {
  id: string
  name: string
  description: string | null
  price: number
  image: string | null
  category: string | null
  isAvailable: boolean
  restaurantId: string
  createdAt: Date
  updatedAt: Date
}

export interface Restaurant {
  id: string
  name: string
  description: string | null
  image: string | null
  address: string | null
  phone: string | null
  email: string | null
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  restaurantId: string
  customerName: string
  customerEmail: string
  customerPhone: string | null
  totalAmount: number
  status: string
  stripePaymentIntentId: string | null
  createdAt: Date
  updatedAt: Date
}
