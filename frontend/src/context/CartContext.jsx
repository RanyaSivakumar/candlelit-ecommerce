
import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  function addToCart(product) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => !item.isGiftSet && item.id === product.id
      )

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id && !item.isGiftSet
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...currentItems, { ...product, quantity: 1 }]
    })
  }

  function addGiftSet({
    occasion,
    recipientName,
    message,
    items,
    packaging,
    image,
  }) {
    if (!items || items.length === 0) return

    const packagingCost = packaging === 'premium' ? 750 : 0

    const candleSubtotal = items.reduce(
      (total, item) => total + item.price,
      0
    )

    const giftSet = {
      id: `gift-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      isGiftSet: true,
      name: 'Personalised Gift Set',
      category: occasion,
      notes: items.map((item) => item.name).join(', '),
      image,
      price: candleSubtotal,
      packaging,
      packagingCost,
      giftOccasion: occasion,
      recipientName,
      giftMessage: message,
      giftItems: items.map(({ id, name, price }) => ({
        id,
        name,
        price,
      })),
      quantity: 1,
    }

    setCartItems((currentItems) => [...currentItems, giftSet])
  }

  function removeFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    )
  }

  function updateQuantity(productId, quantity) {
    if (quantity < 1) {
      removeFromCart(productId)
      return
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  function clearCart() {
    setCartItems([])
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const cartSubtotal = cartItems.reduce(
    (total, item) =>
      total + (item.price + (item.packagingCost || 0)) * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartSubtotal,
        addToCart,
        addGiftSet,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }

  return context
}
