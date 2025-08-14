"use client"
import { useEffect } from "react"
import { useAuth } from "../contexts/AuthContext"
import { useRouter } from "next/navigation"

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!loading && !isAuthenticated()) {
            router.push("/login")
        }
    }, [isAuthenticated, loading, router])

    // Show loading spinner while checking authentication
    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    // If not authenticated, don't render children (redirect will happen in useEffect)
    if (!isAuthenticated()) {
        return null
    }

    return children
}

export default ProtectedRoute
