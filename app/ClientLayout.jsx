"use client"

import React, { useState, useEffect } from "react"
import Loader from "./components/Loader"
import Header from "./components/Header"
import Footer from "./components/Footer"
import { Toaster } from "sonner"
import { CartProvider } from "./context/CartContext"


export default function ClientLayout({ children }) {
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Show loader for 2 seconds on page load
        const timer = setTimeout(() => {
            setIsLoading(false)
        }, 50)

        return () => clearTimeout(timer)
    }, [])

    return (
        <>
            <CartProvider>
                {isLoading && <Loader />}
                <Toaster richColors position="top-right" />
                <Header />
                <main className="min-vh-100">{children}</main>
                <Footer />
            </CartProvider>
        </>
    )
}
