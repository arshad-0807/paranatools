
"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { cartAPI } from "../../lib/api/cart"
import { toast } from "sonner"
import Cookies from "js-cookie"
const CartContext = createContext()

export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) {
        console.error("useCart must be used within a CartProvider. Make sure your component is wrapped with CartProvider.")
        throw new Error("useCart must be used within a CartProvider")
    }
    return context
}

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([])
    const [cartCount, setCartCount] = useState(0)
    const [loading, setLoading] = useState(false)
    const [isInitialized, setIsInitialized] = useState(false)
    const [addingToCart, setAddingToCart] = useState(false)

    // Calculate cart count
    useEffect(() => {
        const count = cartItems.reduce((total, item) => total + item.quantity, 0)
        setCartCount(count)
    }, [cartItems])

    useEffect(() => {
        const initializeCart = async () => {
            setIsInitialized(true)

            // Auto-fetch cart data if user is authenticated
            const token = Cookies.get("authToken")
            if (token) {
                console.log("User authenticated, auto-fetching cart data...")
                await fetchCartItems()
            } else {
                console.log("No auth token found, skipping auto-fetch")
            }
        }

        initializeCart()
    }, [])

    // Fetch cart items
    const fetchCartItems = async () => {
        const token = Cookies.get("authToken")
        if (!token) {
            console.log("No auth token found, skipping cart fetch")
            setCartItems([])
            return
        }

        try {
            setLoading(true)

            const result = await cartAPI.getCartItems()



            if (result.success) {
                console.log("Raw cart data:", result.data)
                const transformedItems = cartAPI.transformCartData(result.data)
                console.log("Transformed cart items:", transformedItems)
                setCartItems(transformedItems)

                // if (transformedItems.length > 0 && !loading) {
                //     toast.success(`Cart loaded with ${transformedItems.length} items`)
                // }
            } else {
                console.error("Failed to fetch cart items:", result.error)
                if (!loading) {
                    toast.error(result.error || "Failed to load cart")
                }
                setCartItems([])
            }
        } catch (error) {
            console.error("Error fetching cart items:", error)
            if (!loading) {
                console.error("Failed to load cart")
            }
            setCartItems([])
        } finally {
            setLoading(false)
        }
    }

    // Add item to cart
    const addToCart = async (productId, quantity = 1) => {
        if (addingToCart) {
            return false
        }

        const token = Cookies.get("authToken")
        if (!token) {
            toast.error("Please login to add items to cart")
            return false
        }

        try {
            setAddingToCart(true)
            const result = await cartAPI.addToCart(productId, quantity)

            if (result.success) {
                toast.success(result.message || "Product added to cart!")
                // Refresh cart items after adding
                await fetchCartItems()
                return true
            } else {
                toast.error(result.error || "Failed to add to cart")
                return false
            }
        } catch (error) {
            toast.error("Failed to add to cart")
            console.error("Error adding to cart:", error)
            return false
        } finally {
            setAddingToCart(false)
        }
    }

    // Update item quantity
    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return

        setCartItems((prevItems) =>
            prevItems.map((item) => (item.productId === productId ? { ...item, quantity: newQuantity } : item)),
        )
    }

    // Remove item from cart
    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.productId !== productId))
        toast.success("Item removed from cart")
    }

    // Clear cart
    const clearCart = () => {
        setCartItems([])
        toast.success("Cart cleared")
    }

    // Calculate totals
    const calculateTotals = () => {
        const totalPurchase = cartItems.reduce((sum, item) => sum + item.currentPrice * item.quantity, 0)
        const totalOriginal = cartItems.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0)
        const savings = totalOriginal - totalPurchase
        const deliveryCharges = 99
        const totalAmount = totalPurchase + deliveryCharges
        const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0)

        return {
            totalPurchase,
            savings,
            deliveryCharges,
            totalAmount,
            totalQuantity,
        }
    }

    const value = {
        cartItems,
        cartCount,
        loading: loading || addingToCart, // Include addingToCart in loading state
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        fetchCartItems,
        calculateTotals,
        isInitialized,
    }

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
