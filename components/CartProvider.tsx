'use client'

import { useEffect } from 'react'
import { useCartStore } from '@/store/cart-store'

export function CartProvider({ children }: { children: React.ReactNode }) {
  // This component ensures the cart store is hydrated on the client
  useEffect(() => {
    useCartStore.persist.rehydrate()
  }, [])

  return <>{children}</>
}
