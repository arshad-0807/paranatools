// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://paranatools.com/api"
// import Cookies from "js-cookie"
// // Get auth token from localStorage
// const getAuthToken = () => {
//     if (typeof window !== "undefined") {
//         return Cookies.get("authToken") || null
//     }
//     return null
// }

// // Add product to cart
// export const addToCart = async (productId, quantity = 1) => {
//     try {
//         const token = getAuthToken()

//         if (!token) {
//             throw new Error("Authentication required")
//         }

//         const response = await fetch(`${API_BASE_URL}/add-to-cart`, {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//                 Authorization: `Bearer ${token}`,
//             },
//             body: JSON.stringify({
//                 product_id: productId.toString(),
//                 qty: quantity.toString(),
//             }),
//         })

//         const data = await response.json()

//         if (data.status_code === 200) {
//             return {
//                 success: true,
//                 message: data.message,
//                 data: data.data,
//             }
//         } else {
//             return {
//                 success: false,
//                 error: data.message || "Failed to add to cart",
//             }
//         }
//     } catch (error) {
//         console.error("Add to cart error:", error)
//         return {
//             success: false,
//             error: error.message || "Network error occurred",
//         }
//     }
// }

// // Get cart items
// export const getCartItems = async () => {
//     try {
//         const token = getAuthToken()

//         if (!token) {
//             throw new Error("Authentication required")
//         }

//         const response = await fetch(`${API_BASE_URL}/my-cart`, {
//             method: "GET",
//             headers: {
//                 Authorization: `Bearer ${token}`,
//                 "Content-Type": "application/json",
//             },
//         })

//         const data = await response.json()

//         if (data.status_code === 200) {
//             return {
//                 success: true,
//                 data: data.data,
//                 message: data.message,
//             }
//         } else {
//             return {
//                 success: false,
//                 error: data.message || "Failed to fetch cart items",
//             }
//         }
//     } catch (error) {
//         console.error("Get cart items error:", error)
//         return {
//             success: false,
//             error: error.message || "Network error occurred",
//         }
//     }
// }

// // Transform cart data for UI
// export const transformCartData = (cartItems) => {
//     if (!cartItems || !Array.isArray(cartItems)) {
//         return []
//     }

//     return cartItems.map((item) => ({
//         id: item.id,
//         productId: item.product_id,
//         name: item.product_name || item.title,
//         image: item.image ? `${item.base_url}/${item.image}` : "/placeholder.svg",
//         currentPrice: Number.parseFloat(item.offer_price || item.price),
//         originalPrice: Number.parseFloat(item.regular_price || item.original_price),
//         quantity: Number.parseInt(item.quantity || item.qty),
//         stock: item.stock,
//         rating: Number.parseFloat(item.rating || 0),
//         moq: Number.parseInt(item.moq || 1),
//         deliveryTime: item.delivery_time || "2-3 days",
//     }))
// }

// export const cartAPI = {
//     addToCart,
//     getCartItems,
//     transformCartData,
// }
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://paranatools.com/api"

// Get auth token from localStorage
const getAuthToken = () => {
    if (typeof window !== "undefined") {
        return localStorage.getItem("authToken")
    }
    return null
}

// Add product to cart
export const addToCart = async (productId, quantity = 1) => {
    try {
        const token = getAuthToken()

        if (!token) {
            throw new Error("Authentication required")
        }

        const response = await fetch(`${API_BASE_URL}/add-to-cart`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                product_id: productId.toString(),
                qty: quantity.toString(),
            }),
        })

        const data = await response.json()

        if (data.status_code === 200) {
            return {
                success: true,
                message: data.message,
                data: data.data,
            }
        } else {
            return {
                success: false,
                error: data.message || "Failed to add to cart",
            }
        }
    } catch (error) {
        console.error("Add to cart error:", error)
        return {
            success: false,
            error: error.message || "Network error occurred",
        }
    }
}

// Get cart items
export const getCartItems = async () => {
    try {
        const token = getAuthToken()

        if (!token) {
            throw new Error("Authentication required")
        }

        const response = await fetch(`${API_BASE_URL}/my-cart`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        })

        const data = await response.json()

        if (data.status_code === 200) {
            return {
                success: true,
                data: data.data,
                message: data.message,
            }
        } else {
            return {
                success: false,
                error: data.message || "Failed to fetch cart items",
            }
        }
    } catch (error) {
        console.error("Get cart items error:", error)
        return {
            success: false,
            error: error.message || "Network error occurred",
        }
    }
}

export const transformCartData = (apiResponse) => {
    // Handle the nested structure: data.product[]
    const cartItems = apiResponse?.product || []

    if (!Array.isArray(cartItems)) {
        return []
    }

    return cartItems.map((item) => {
        const product = item.product || {}
        const images = product.product_image ? product.product_image.split(",") : []
        const firstImage = images[0] || ""

        return {
            id: item.id,
            productId: product.id,
            name: product.title || "Unknown Product",
            image: firstImage ? firstImage : "/placeholder.svg",
            currentPrice: Number.parseFloat(product.offer_price || product.regular_price || 0),
            originalPrice: Number.parseFloat(product.regular_price || 0),
            quantity: Number.parseInt(item.qty || 1),
            stock: product.stock || "in stock",
            rating: Number.parseFloat(product.rating || 0),
            moq: Number.parseInt(product.quantity || 1),
            deliveryTime: "2-3 days",
            weight: product.weight || "0",
            comment: item.comment || "",
        }
    })
}

export const cartAPI = {
    addToCart,
    getCartItems,
    transformCartData,
}
