// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import Image from "next/image"
// import { Minus, Plus, Trash2, ArrowLeft } from "lucide-react"


// export default function CartPage() {
//     const [cartItems, setCartItems] = useState([
//         {
//             id: 1,
//             name: "PARANA Heavy Duty Power Drill 18V",
//             image: "/placeholder.svg?height=80&width=80",
//             rating: 4.2,
//             currentPrice: 2499,
//             originalPrice: 3199,
//             quantity: 1,
//             moq: 3,
//             deliveryTime: "2-3 days",
//         },
//         {
//             id: 2,
//             name: "PARANA Circular Saw Blade Set 24T",
//             image: "/placeholder.svg?height=80&width=80",
//             rating: 4.8,
//             currentPrice: 899,
//             originalPrice: 1299,
//             quantity: 2,
//             moq: 2,
//             deliveryTime: "2-3 days",
//         },
//     ])

//     const [promoCode, setPromoCode] = useState("")
//     const [orderNote, setOrderNote] = useState("")

//     const updateQuantity = (id, newQuantity) => {
//         if (newQuantity < 1) return
//         setCartItems((items) =>
//             items.map((item) =>
//                 item.id === id ? { ...item, quantity: newQuantity } : item
//             )
//         )
//     }

//     const removeItem = (id) => {
//         setCartItems((items) => items.filter((item) => item.id !== id))
//     }

//     const calculateTotals = () => {
//         const totalPurchase = cartItems.reduce((sum, item) => sum + item.currentPrice * item.quantity, 0)
//         const totalOriginal = cartItems.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0)
//         const savings = totalOriginal - totalPurchase
//         const deliveryCharges = 99
//         const totalAmount = totalPurchase + deliveryCharges
//         const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0)

//         return { totalPurchase, savings, deliveryCharges, totalAmount, totalQuantity }
//     }

//     const { totalPurchase, savings, deliveryCharges, totalAmount, totalQuantity } = calculateTotals()

//     return (
//         <div className="min-vh-100 d-flex flex-column">


//             {/* Cart Header */}
//             <div className="cart-header">
//                 <div className="container">
//                     <div className="d-flex align-items-center">
//                         <Link href="/" className="text-white me-3">
//                             <ArrowLeft size={20} />
//                         </Link>
//                         <h1 className="cart-title mb-0">MY Cart</h1>
//                     </div>
//                 </div>
//             </div>

//             <div className="container my-4 flex-grow-1">
//                 <div className="row">
//                     {/* Cart Items */}
//                     <div className="col-lg-8">
//                         {/* Delivery Address */}
//                         <div className="delivery-section mb-4">
//                             <div className="d-flex justify-content-between align-items-center">
//                                 <div>
//                                     <span className="delivery-label">Deliver To:</span>
//                                     <div className="delivery-address">Select Address</div>
//                                 </div>
//                                 <Link href="#" className="change-link">
//                                     Change
//                                 </Link>
//                             </div>
//                         </div>

//                         {/* Cart Items */}
//                         <div className="cart-items">
//                             {cartItems.map((item) => (
//                                 <div key={item.id} className="cart-item">
//                                     <div className="row align-items-center">
//                                         <div className="col-md-2">
//                                             <div className="product-image">
//                                                 <Image
//                                                     src={item.image || "/placeholder.svg"}
//                                                     alt={item.name}
//                                                     width={80}
//                                                     height={80}
//                                                     className="img-fluid"
//                                                 />
//                                             </div>
//                                         </div>
//                                         <div className="col-md-6">
//                                             <h5 className="product-name">{item.name}</h5>
//                                             <div className="product-rating">
//                                                 <div className="stars">
//                                                     {[...Array(5)].map((_, i) => (
//                                                         <span
//                                                             key={i}
//                                                             className={i < Math.floor(item.rating) ? "star filled" : "star"}
//                                                         >
//                                                             ★
//                                                         </span>
//                                                     ))}
//                                                     <span className="rating-value">{item.rating}</span>
//                                                 </div>
//                                             </div>
//                                             <div className="product-price">
//                                                 <span className="current-price">₹{item.currentPrice.toLocaleString()}</span>
//                                                 <span className="original-price">₹{item.originalPrice.toLocaleString()}</span>
//                                             </div>
//                                             <div className="product-moq">Minimum Order Quantity (MOQ) {item.moq}</div>
//                                             <div className="delivery-info">
//                                                 <span className="delivery-icon">🚚</span>
//                                                 Delivery in {item.deliveryTime}
//                                             </div>
//                                         </div>
//                                         <div className="col-md-3">
//                                             <div className="quantity-controls">
//                                                 <button
//                                                     className="qty-btn"
//                                                     onClick={() => updateQuantity(item.id, item.quantity - 1)}
//                                                 >
//                                                     <Minus size={16} />
//                                                 </button>
//                                                 <span className="quantity">{item.quantity}</span>
//                                                 <button
//                                                     className="qty-btn"
//                                                     onClick={() => updateQuantity(item.id, item.quantity + 1)}
//                                                 >
//                                                     <Plus size={16} />
//                                                 </button>
//                                             </div>
//                                         </div>
//                                         <div className="col-md-1">
//                                             <button className="remove-btn" onClick={() => removeItem(item.id)}>
//                                                 <Trash2 size={18} />
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>

//                         {/* Order Note */}
//                         <div className="order-note-section mt-4">
//                             <textarea
//                                 className="form-control order-note-input"
//                                 placeholder="Add Order Note (Optional)"
//                                 value={orderNote}
//                                 onChange={(e) => setOrderNote(e.target.value)}
//                                 rows={3}
//                             />
//                         </div>

//                         {/* Add More Products */}
//                         <div className="add-more-section mt-3">
//                             <Link href="/" className="add-more-link">
//                                 + Add More Products
//                             </Link>
//                         </div>

//                         {/* Bottom Total (Mobile) */}
//                         <div className="bottom-total d-lg-none mt-4">
//                             <div className="d-flex justify-content-between align-items-center">
//                                 <div>
//                                     <span className="total-label">Total Amount</span>
//                                     <div className="total-amount">₹{totalAmount.toLocaleString()}</div>
//                                 </div>
//                                 <button className="btn continue-btn">Continue →</button>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Bill Summary */}
//                     <div className="col-lg-4">
//                         <div className="bill-summary">
//                             <h4 className="summary-title">Bill Summary</h4>

//                             <div className="summary-row">
//                                 <span>Total Purchase (Qty. {totalQuantity})</span>
//                                 <span>₹{totalPurchase.toLocaleString()}</span>
//                             </div>

//                             <div className="summary-row savings">
//                                 <span>Savings</span>
//                                 <span>-₹{savings.toLocaleString()}</span>
//                             </div>

//                             <div className="summary-row">
//                                 <span>Delivery Charges</span>
//                                 <span>₹{deliveryCharges}</span>
//                             </div>

//                             <hr className="summary-divider" />

//                             <div className="summary-row total">
//                                 <span>Total Amount</span>
//                                 <span>₹{totalAmount.toLocaleString()}</span>
//                             </div>

//                             {/* Promo Code */}
//                             <div className="promo-section mt-3">
//                                 <div className="input-group">
//                                     <input
//                                         type="text"
//                                         className="form-control promo-input"
//                                         placeholder="Enter Promo Code"
//                                         value={promoCode}
//                                         onChange={(e) => setPromoCode(e.target.value)}
//                                     />
//                                     <button className="btn apply-btn">Apply</button>
//                                 </div>
//                             </div>

//                             {/* Continue Button (Desktop) */}
//                             <button className="btn continue-btn w-100 mt-4 d-none d-lg-block">Continue →</button>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//         </div>
//     )
// }

// "use client"

// import { useState, useEffect } from "react"
// import Link from "next/link"
// import Image from "next/image"
// import { Minus, Plus, Trash2, ArrowLeft } from "lucide-react"
// import { useCart } from "../context/CartContext"
// import Header from "../components/Header"
// import Footer from "../components/Footer"


// export default function CartPage() {
//     const { cartItems, loading, updateQuantity, removeFromCart, calculateTotals, fetchCartItems } = useCart()

//     const [promoCode, setPromoCode] = useState("")
//     const [orderNote, setOrderNote] = useState("")

//     useEffect(() => {
//         fetchCartItems()
//     }, [])

//     const handleUpdateQuantity = (productId, newQuantity) => {
//         if (newQuantity < 1) return
//         updateQuantity(productId, newQuantity)
//     }

//     const handleRemoveItem = (productId) => {
//         removeFromCart(productId)
//     }

//     const { totalPurchase, savings, deliveryCharges, totalAmount, totalQuantity } = calculateTotals()

//     if (loading) {
//         return (
//             <>
//                
//                 <div className="container my-5">
//                     <div className="text-center py-5">
//                         <div className="spinner-border text-primary" role="status">
//                             <span className="visually-hidden">Loading...</span>
//                         </div>
//                         <p className="mt-2">Loading cart...</p>
//                     </div>
//                 </div>
//                
//             </>
//         )
//     }

//     return (
//         <>
//            
//             <div className="min-vh-100 d-flex flex-column">
//                 {/* Cart Header */}
//                 <div className="cart-header">
//                     <div className="container">
//                         <div className="d-flex align-items-center">
//                             <Link href="/" className="text-white me-3">
//                                 <ArrowLeft size={20} />
//                             </Link>
//                             <h1 className="cart-title mb-0">MY Cart ({cartItems.length} items)</h1>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="container my-4 flex-grow-1">
//                     {cartItems.length === 0 ? (
//                         <div className="text-center py-5">
//                             <h3>Your cart is empty</h3>
//                             <p className="text-muted">Add some products to get started</p>
//                             <Link href="/" className="btn btn-primary">
//                                 Continue Shopping
//                             </Link>
//                         </div>
//                     ) : (
//                         <div className="row">
//                             {/* Cart Items */}
//                             <div className="col-lg-8">
//                                 {/* Delivery Address */}
//                                 <div className="delivery-section mb-4">
//                                     <div className="d-flex justify-content-between align-items-center">
//                                         <div>
//                                             <span className="delivery-label">Deliver To:</span>
//                                             <div className="delivery-address">Select Address</div>
//                                         </div>
//                                         <Link href="#" className="change-link">
//                                             Change
//                                         </Link>
//                                     </div>
//                                 </div>

//                                 {/* Cart Items */}
//                                 <div className="cart-items">
//                                     {cartItems.map((item) => (
//                                         <div key={item.id} className="cart-item">
//                                             <div className="row align-items-center">
//                                                 <div className="col-md-2">
//                                                     <div className="product-image">
//                                                         <Image
//                                                             src={item.image || "/placeholder.svg"}
//                                                             alt={item.name}
//                                                             width={80}
//                                                             height={80}
//                                                             className="img-fluid"
//                                                         />
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-md-6">
//                                                     <h5 className="product-name">{item.name}</h5>
//                                                     <div className="product-rating">
//                                                         <div className="stars">
//                                                             {[...Array(5)].map((_, i) => (
//                                                                 <span key={i} className={i < Math.floor(item.rating) ? "star filled" : "star"}>
//                                                                     ★
//                                                                 </span>
//                                                             ))}
//                                                             <span className="rating-value">{item.rating}</span>
//                                                         </div>
//                                                     </div>
//                                                     <div className="product-price">
//                                                         <span className="current-price">₹{item.currentPrice.toLocaleString()}</span>
//                                                         {item.originalPrice && (
//                                                             <span className="original-price">₹{item.originalPrice.toLocaleString()}</span>
//                                                         )}
//                                                     </div>
//                                                     <div className="product-moq">Minimum Order Quantity (MOQ) {item.moq}</div>
//                                                     <div className="delivery-info">
//                                                         <span className="delivery-icon">🚚</span>
//                                                         Delivery in {item.deliveryTime}
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-md-3">
//                                                     <div className="quantity-controls">
//                                                         <button
//                                                             className="qty-btn"
//                                                             onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
//                                                         >
//                                                             <Minus size={16} />
//                                                         </button>
//                                                         <span className="quantity">{item.quantity}</span>
//                                                         <button
//                                                             className="qty-btn"
//                                                             onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
//                                                         >
//                                                             <Plus size={16} />
//                                                         </button>
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-md-1">
//                                                     <button className="remove-btn" onClick={() => handleRemoveItem(item.productId)}>
//                                                         <Trash2 size={18} />
//                                                     </button>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>

//                                 {/* Order Note */}
//                                 <div className="order-note-section mt-4">
//                                     <textarea
//                                         className="form-control order-note-input"
//                                         placeholder="Add Order Note (Optional)"
//                                         value={orderNote}
//                                         onChange={(e) => setOrderNote(e.target.value)}
//                                         rows={3}
//                                     />
//                                 </div>

//                                 {/* Add More Products */}
//                                 <div className="add-more-section mt-3">
//                                     <Link href="/" className="add-more-link">
//                                         + Add More Products
//                                     </Link>
//                                 </div>

//                                 {/* Bottom Total (Mobile) */}
//                                 <div className="bottom-total d-lg-none mt-4">
//                                     <div className="d-flex justify-content-between align-items-center">
//                                         <div>
//                                             <span className="total-label">Total Amount</span>
//                                             <div className="total-amount">₹{totalAmount.toLocaleString()}</div>
//                                         </div>
//                                         <button className="btn continue-btn">Continue →</button>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Bill Summary */}
//                             <div className="col-lg-4">
//                                 <div className="bill-summary">
//                                     <h4 className="summary-title">Bill Summary</h4>

//                                     <div className="summary-row">
//                                         <span>Total Purchase (Qty. {totalQuantity})</span>
//                                         <span>₹{totalPurchase.toLocaleString()}</span>
//                                     </div>

//                                     <div className="summary-row savings">
//                                         <span>Savings</span>
//                                         <span>-₹{savings.toLocaleString()}</span>
//                                     </div>

//                                     <div className="summary-row">
//                                         <span>Delivery Charges</span>
//                                         <span>₹{deliveryCharges}</span>
//                                     </div>

//                                     <hr className="summary-divider" />

//                                     <div className="summary-row total">
//                                         <span>Total Amount</span>
//                                         <span>₹{totalAmount.toLocaleString()}</span>
//                                     </div>

//                                     {/* Promo Code */}
//                                     <div className="promo-section mt-3">
//                                         <div className="input-group">
//                                             <input
//                                                 type="text"
//                                                 className="form-control promo-input"
//                                                 placeholder="Enter Promo Code"
//                                                 value={promoCode}
//                                                 onChange={(e) => setPromoCode(e.target.value)}
//                                             />
//                                             <button className="btn apply-btn">Apply</button>
//                                         </div>
//                                     </div>

//                                     {/* Continue Button (Desktop) */}
//                                     <button className="btn continue-btn w-100 mt-4 d-none d-lg-block">Continue →</button>
//                                 </div>
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </div>
//            
//         </>
//     )
// }

"use client"
import { useState, useEffect } from "react"
import Link from "next/link"

import { Minus, Plus, Trash2, ArrowLeft } from "lucide-react"
import { useCart } from "../context/CartContext"
import Header from "../components/Header"
import Footer from "../components/Footer"

export default function CartPage() {
    const { cartItems, loading, updateQuantity, removeFromCart, calculateTotals, fetchCartItems } = useCart()

    const [promoCode, setPromoCode] = useState("")
    const [orderNote, setOrderNote] = useState("")

    useEffect(() => {
        fetchCartItems()
    }, [])

    const handleUpdateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return
        updateQuantity(productId, newQuantity)
    }

    const handleRemoveItem = (productId) => {
        removeFromCart(productId)
    }

    const { totalPurchase, savings, deliveryCharges, totalAmount, totalQuantity } = calculateTotals()

    if (loading) {
        return (
            <>

                <div className="container my-5">
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-2">Loading cart...</p>
                    </div>
                </div>

            </>
        )
    }

    return (
        <>

            <div className="min-vh-100 d-flex flex-column">
                {/* Cart Header */}
                <div className="cart-header">
                    <div className="container">
                        <div className="d-flex align-items-center">
                            <Link href="/" className="text-white me-3">
                                <ArrowLeft size={20} />
                            </Link>
                            <h1 className="cart-title mb-0">MY Cart ({cartItems.length} items)</h1>
                        </div>
                    </div>
                </div>

                <div className="container my-4 flex-grow-1">
                    {cartItems.length === 0 ? (
                        <div className="text-center py-5">
                            <h3>Your cart is empty</h3>
                            <p className="text-muted">Add some products to get started</p>
                            <Link href="/" className="btn btn-primary">
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="row">
                            {/* Cart Items */}
                            <div className="col-lg-8">
                                {/* Delivery Address */}
                                <div className="delivery-section mb-4">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <span className="delivery-label">Deliver To:</span>
                                            <div className="delivery-address">Select Address</div>
                                        </div>
                                        <Link href="#" className="change-link">
                                            Change
                                        </Link>
                                    </div>
                                </div>

                                {/* Cart Items */}
                                <div className="cart-items">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="cart-item">
                                            <div className="row align-items-center">
                                                <div className="col-md-2">
                                                    <div className="product-image">
                                                        <img
                                                            src={item.image || "/placeholder.svg"}
                                                            alt={item.name}
                                                            width={80}
                                                            height={80}
                                                            className="img-fluid"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <h5 className="product-name">{item.name}</h5>
                                                    <div className="product-rating">
                                                        <div className="stars">
                                                            {[...Array(5)].map((_, i) => (
                                                                <span key={i} className={i < Math.floor(item.rating) ? "star filled" : "star"}>
                                                                    ★
                                                                </span>
                                                            ))}
                                                            <span className="rating-value">{item.rating}</span>
                                                        </div>
                                                    </div>
                                                    <div className="product-price">
                                                        <span className="current-price">₹{item.currentPrice.toLocaleString()}</span>
                                                        {item.originalPrice && (
                                                            <span className="original-price">₹{item.originalPrice.toLocaleString()}</span>
                                                        )}
                                                    </div>
                                                    <div className="product-moq">Minimum Order Quantity (MOQ) {item.moq}</div>
                                                    <div className="delivery-info">
                                                        <span className="delivery-icon">🚚</span>
                                                        Delivery in {item.deliveryTime}
                                                    </div>
                                                </div>
                                                <div className="col-md-3">
                                                    <div className="quantity-controls">
                                                        <button
                                                            className="qty-btn"
                                                            onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                                                        >
                                                            <Minus size={16} />
                                                        </button>
                                                        <span className="quantity">{item.quantity}</span>
                                                        <button
                                                            className="qty-btn"
                                                            onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                                                        >
                                                            <Plus size={16} />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="col-md-1">
                                                    <button className="remove-btn" onClick={() => handleRemoveItem(item.productId)}>
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Order Note */}
                                <div className="order-note-section mt-4">
                                    <textarea
                                        className="form-control order-note-input"
                                        placeholder="Add Order Note (Optional)"
                                        value={orderNote}
                                        onChange={(e) => setOrderNote(e.target.value)}
                                        rows={3}
                                    />
                                </div>

                                {/* Add More Products */}
                                <div className="add-more-section mt-3">
                                    <Link href="/" className="add-more-link">
                                        + Add More Products
                                    </Link>
                                </div>

                                {/* Bottom Total (Mobile) */}
                                <div className="bottom-total d-lg-none mt-4">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <span className="total-label">Total Amount</span>
                                            <div className="total-amount">₹{totalAmount.toLocaleString()}</div>
                                        </div>
                                        <button className="btn continue-btn">Continue →</button>
                                    </div>
                                </div>
                            </div>

                            {/* Bill Summary */}
                            <div className="col-lg-4">
                                <div className="bill-summary">
                                    <h4 className="summary-title">Bill Summary</h4>

                                    <div className="summary-row">
                                        <span>Total Purchase (Qty. {totalQuantity})</span>
                                        <span>₹{totalPurchase.toLocaleString()}</span>
                                    </div>

                                    <div className="summary-row savings">
                                        <span>Savings</span>
                                        <span>-₹{savings.toLocaleString()}</span>
                                    </div>

                                    <div className="summary-row">
                                        <span>Delivery Charges</span>
                                        <span>₹{deliveryCharges}</span>
                                    </div>

                                    <hr className="summary-divider" />

                                    <div className="summary-row total">
                                        <span>Total Amount</span>
                                        <span>₹{totalAmount.toLocaleString()}</span>
                                    </div>

                                    {/* Promo Code */}
                                    <div className="promo-section mt-3">
                                        <div className="input-group">
                                            <input
                                                type="text"
                                                className="form-control promo-input"
                                                placeholder="Enter Promo Code"
                                                value={promoCode}
                                                onChange={(e) => setPromoCode(e.target.value)}
                                            />
                                            <button className="btn apply-btn">Apply</button>
                                        </div>
                                    </div>

                                    {/* Continue Button (Desktop) */}
                                    <button className="btn continue-btn w-100 mt-4 d-none d-lg-block">Continue →</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

        </>
    )
}
