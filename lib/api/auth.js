
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://your-api-base-url.com"

// Send OTP to mobile number
export const sendOTP = async (mobileNumber) => {
    try {
        const response = await fetch(`${API_BASE_URL}/resend-otp`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                mobile_number: mobileNumber, // Updated to match API format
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
            throw new Error(data.message || "Failed to send OTP")
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Network error occurred",
        }
    }
}

// Verify OTP
export const verifyOTP = async (mobileNumber, otp) => {
    try {
        const response = await fetch(`${API_BASE_URL}/otp-verify`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                mobile_number: mobileNumber, // Updated to match API format
                otp: otp, // Removed sessionId as it's not needed
            }),
        })

        const data = await response.json()

        if (data.status_code === 200) {
            return {
                success: true,
                message: data.message,
                token: data.data.token, // Extract token from data object
            }
        } else {
            throw new Error(data.message || "Invalid OTP")
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Network error occurred",
        }
    }
}

// Register new user
export const registerUser = async (userData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                mobile_number: userData.mobile, // Updated to match API format
                name: userData.name,
                email: userData.email,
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
            throw new Error(data.message || "Registration failed")
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Network error occurred",
        }
    }
}

export const resendOTP = async (mobileNumber) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/resend-otp`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                mobile_number: mobileNumber,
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
            throw new Error(data.message || "Failed to resend OTP")
        }
    } catch (error) {
        return {
            success: false,
            message: error.message || "Network error occurred",
        }
    }
}

export const makeAuthenticatedRequest = async (url, options = {}) => {
    const token = localStorage.getItem("authToken")

    if (!token) {
        throw new Error("No authentication token found")
    }

    const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
    }

    const response = await fetch(url, {
        ...options,
        headers,
    })

    // Handle token expiration
    if (response.status === 401) {
        localStorage.removeItem("authToken")
        localStorage.removeItem("authUser")
        window.location.href = "/login"
        throw new Error("Session expired. Please login again.")
    }

    return response
}
