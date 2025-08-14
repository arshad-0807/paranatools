"use client"
import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

const AuthContext = createContext({})

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    // Check for existing token on mount
    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = () => {
        try {
            const storedToken = localStorage.getItem("authToken")
            const storedUser = localStorage.getItem("authUser")

            if (storedToken) {
                setToken(storedToken)
                // Set token in cookies for middleware
                document.cookie = `authToken=${storedToken}; path=/; max-age=${7 * 24 * 60 * 60}` // 7 days

                if (storedUser) {
                    setUser(JSON.parse(storedUser))
                }
            }
        } catch (error) {
            console.error("Error checking auth:", error)
            logout()
        } finally {
            setLoading(false)
        }
    }

    const login = (tokenData, userData = null) => {
        try {
            // Store token in localStorage
            localStorage.setItem("authToken", tokenData)

            // Store user data if provided
            if (userData) {
                localStorage.setItem("authUser", JSON.stringify(userData))
                setUser(userData)
            }

            // Set token in cookies for middleware
            document.cookie = `authToken=${tokenData}; path=/; max-age=${7 * 24 * 60 * 60}` // 7 days

            setToken(tokenData)
            toast.success("Login successful!")

            // Redirect to home page
            router.push("/")
        } catch (error) {
            console.error("Error during login:", error)
            toast.error("Login failed. Please try again.")
        }
    }

    const logout = () => {
        try {
            // Clear localStorage
            localStorage.removeItem("authToken")
            localStorage.removeItem("authUser")
            localStorage.removeItem("authMobile")

            // Clear cookies
            document.cookie = "authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT"

            // Reset state
            setToken(null)
            setUser(null)

            toast.success("Logged out successfully!")

            // Redirect to login
            router.push("/login")
        } catch (error) {
            console.error("Error during logout:", error)
        }
    }

    const isAuthenticated = () => {
        return !!token
    }

    const getAuthHeader = () => {
        return token ? `Bearer ${token}` : null
    }

    const value = {
        user,
        token,
        loading,
        login,
        logout,
        isAuthenticated,
        getAuthHeader,
        checkAuth,
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
