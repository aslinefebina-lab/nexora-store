
import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nexora_cart')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('nexora_cart', JSON.stringify(cart))
  }, [cart])

  function addToCart(product) {
    setCart(current => {
      const existing = current.find(item => Number(item.id) === Number(product.id))

      if (existing) {
        if (existing.qty >= Number(existing.stock)) return current

        return current.map(item =>
          Number(item.id) === Number(product.id)
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      }

      if (Number(product.stock) < 1) return current
      return [...current, { ...product, qty: 1 }]
    })
  }

  function updateQuantity(id, qty) {
    setCart(current =>
      current.map(item =>
        Number(item.id) === Number(id)
          ? { ...item, qty: Math.max(1, Math.min(Number(qty), Number(item.stock))) }
          : item
      )
    )
  }

  function removeFromCart(id) {
    setCart(current => current.filter(item => Number(item.id) !== Number(id)))
  }

  function clearCart() {
    setCart([])
  }

  const count = cart.reduce((sum, item) => sum + item.qty, 0)
  const total = cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0)

  return (
    <CartContext.Provider value={{
      cart, count, total, addToCart, updateQuantity, removeFromCart, clearCart
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
