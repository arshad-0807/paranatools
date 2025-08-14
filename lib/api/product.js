const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://paranatools.com/api"

export const getProductDetails = async (productId) => {
    try {
        const token = localStorage.getItem("authToken")

        const response = await fetch(`${API_BASE_URL}/product-details`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                product_id: productId,
            }),
        })

        const data = await response.json()

        if (data.status_code === 200) {
            return {
                success: true,
                data: data.data,
            }
        } else {
            return {
                success: false,
                error: data.message || "Failed to fetch product details",
            }
        }
    } catch (error) {
        console.error("Product details API error:", error)
        return {
            success: false,
            error: "Network error occurred",
        }
    }
}
