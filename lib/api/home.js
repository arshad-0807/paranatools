import Cookies from "js-cookie"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

export const homeAPI = {
    // Fetch home screen data
    async getHomeScreenData(page = 1) {
        try {
            const response = await fetch(`/api/home-screen-second?page=${page}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${Cookies.get('authToken')}`
                },
            })

            const data = await response.json()

            if (data.status_code === 200) {
                return {
                    success: true,
                    data: data.data,
                    message: data.message || "Data fetched successfully",
                }
            } else {
                return {
                    success: false,
                    message: data.message || "Failed to fetch data",
                }
            }
        } catch (error) {
            console.error("Home API Error:", error)
            return {
                success: false,
                message: "Network error occurred",
            }
        }
    },

    // Transform API product data to component format
    transformProductData(apiProducts) {
        return apiProducts.map((product) => ({
            id: product.id,
            name: product.title,
            image:
                product.all_image && product.all_image.length > 0
                    ? `${product.base_url}/${product.all_image[0]}`
                    : "/placeholder.svg?height=200&width=200",
            rating: product.rating || 0,
            reviews: product.rating || 0,
            price: Number.parseInt(product.offer_price || product.regular_price),
            originalPrice: product.offer_price ? Number.parseInt(product.regular_price) : null,
            discount: product.offer_price
                ? `${Math.round(((product.regular_price - product.offer_price) / product.regular_price) * 100)}% OFF`
                : null,
            minQty: product.quantity || 1,
            stock: product.stock,
            slug: product.slug,
        }))
    },
}
