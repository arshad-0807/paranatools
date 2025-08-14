// "use client"

// import { usePathname } from "next/navigation"
// import Header from "../components/Header"
// import Footer from "../components/Footer"
// import "../globals.css"
// export default function RootLayoutContent({ children }) {
//     const pathname = usePathname()

//     const isAuthRoute = pathname.startsWith("/login") ||
//         pathname.startsWith("/signup") ||
//         pathname.startsWith("/otp")

//     return (
//         <>
//             {!isAuthRoute && <Header />}
//             <main>{children}</main>
//             {!isAuthRoute && <Footer />}
//         </>
//     )
// }
// import React from "react"
// import { Toaster } from "sonner" // Added Sonner Toaster import

// import { AuthProvider } from "../context/AuthContext"
// import "../globals.css"
// import ClientLayout from "../ClientLayout"
// import Providers from "../context/Providers"
// export const metadata = {
//     title: "Parana Tools - Mobile Repair Equipment Supplier",
//     description:
//         "Premier mobile industry wholesale supplier for all your mobile business needs. Quality tools, machines, and accessories.",
// }

// export default function RootLayout({ children }) {
//     return (
//         <html lang="en">
//             <head>
//                 {/* Added Font Awesome for loader icons */}
//                 <link
//                     rel="stylesheet"
//                     href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
//                 />
//             </head>
//             <body>

//                 <Providers>
//                     <ClientLayout>{children}</ClientLayout>
//                 </Providers>

//                 <Toaster
//                     position="top-right"
//                     richColors
//                     closeButton
//                     duration={4000}
//                 />
//             </body>
//         </html>
//     )
// }


import React from "react"
import { Metadata } from "next"
import { Toaster } from "sonner" // Added Sonner Toaster import
import ClientLayout from "../ClientLayout"
import { AuthProvider } from "../context/AuthContext"
import "../globals.css"
import { CartProvider } from "../context/CartContext"

export const metadata = {
    title: "Parana Tools - Mobile Repair Equipment Supplier",
    description:
        "Premier mobile industry wholesale supplier for all your mobile business needs. Quality tools, machines, and accessories.",
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                {/* Added Font Awesome for loader icons */}
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
            </head>
            <body>
                <AuthProvider>
                    {/* <CartProvider> */}
                    {/* Using ClientLayout component for loading state management */}
                    <ClientLayout>{children}</ClientLayout>
                    {/* </CartProvider> */}
                </AuthProvider>
                <Toaster position="top-right" richColors closeButton duration={4000} />
            </body>
        </html>
    )
}
