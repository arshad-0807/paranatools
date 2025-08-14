"use client"

import { useState } from "react"


export default function PaymentPage() {
    const [totalAmount] = useState(5889.0)
    const [paymentMethod, setPaymentMethod] = useState("paynow")
    const [codAmount, setCodAmount] = useState("minimum")
    const [customAmount, setCustomAmount] = useState("")
    const [showWhatsApp, setShowWhatsApp] = useState(false)

    const minimumCodAmount = Math.ceil(totalAmount * 0.1)

    const handlePaymentMethodChange = (method) => {
        setPaymentMethod(method)
    }

    const handleCodAmountChange = (type) => {
        setCodAmount(type)
        if (type === "minimum") {
            setCustomAmount("")
        }
    }

    const handlePlaceOrder = () => {
        if (paymentMethod === "paynow") {
            // Handle Pay Now logic
            alert("Redirecting to payment gateway...")
        } else {
            // Handle COD logic
            const amount = codAmount === "minimum" ? minimumCodAmount : Number.parseFloat(customAmount)
            if (codAmount === "custom" && (!customAmount || amount < minimumCodAmount)) {
                alert(`Please enter amount minimum ₹${minimumCodAmount}`)
                return
            }
            alert(`COD Order placed with advance payment of ₹${amount}`)
        }
    }

    return (
        <div className="min-vh-100 d-flex flex-column">


            {/* Payment Header */}
            <div className="payment-header">
                <div className="container">
                    <h1 className="payment-title">Payment</h1>
                </div>
            </div>

            {/* Main Content */}
            <div className="container flex-grow-1 py-4">
                <div className="row">
                    <div className="col-lg-7">
                        {/* Total Amount Section */}
                        <div className="payment-section">
                            <div className="total-amount-header">
                                <span className="total-label">Total Amount</span>
                                <span className="total-value">₹ {totalAmount.toFixed(1)}</span>
                            </div>
                        </div>

                        {/* Pay Now Section */}
                        <div className="payment-section">
                            <div className="payment-option">
                                <h3 className="payment-option-title">Pay Now (Save More) (Free Gift)</h3>
                                <p className="payment-option-subtitle">Faster Delivery less shipping amount</p>
                                <button
                                    className="btn place-order-btn w-100"
                                    onClick={() => {
                                        setPaymentMethod("paynow")
                                        handlePlaceOrder()
                                    }}
                                >
                                    Place Order
                                </button>
                            </div>
                        </div>

                        {/* Cash on Delivery Section */}
                        <div className="payment-section">
                            <div className="payment-option">
                                <h3 className="payment-option-title">Cash On Delivery</h3>
                                <div className="cod-info">
                                    <p>Minimum 10% Amount have to pay for COD orders</p>
                                    <p>(Shipping Charges can be different)</p>
                                </div>

                                <div className="cod-amount-selection">
                                    <p className="selection-label">Select Amount for place order</p>

                                    <div className="radio-option">
                                        <input
                                            type="radio"
                                            id="minimum-amount"
                                            name="cod-amount"
                                            checked={codAmount === "minimum"}
                                            onChange={() => handleCodAmountChange("minimum")}
                                        />
                                        <label htmlFor="minimum-amount">₹ {minimumCodAmount} (Minimum Amount)</label>
                                    </div>

                                    <div className="radio-option">
                                        <input
                                            type="radio"
                                            id="custom-amount"
                                            name="cod-amount"
                                            checked={codAmount === "custom"}
                                            onChange={() => handleCodAmountChange("custom")}
                                        />
                                        <label htmlFor="custom-amount">Enter Custom Amount</label>
                                    </div>

                                    {codAmount === "custom" && (
                                        <div className="custom-amount-input">
                                            <input
                                                type="number"
                                                className="form-control"
                                                placeholder="Enter amount"
                                                value={customAmount}
                                                onChange={(e) => setCustomAmount(e.target.value)}
                                                min={minimumCodAmount}
                                            />
                                        </div>
                                    )}
                                </div>

                                <button
                                    className="btn place-order-btn w-100 mt-3"
                                    onClick={() => {
                                        setPaymentMethod("cod")
                                        handlePlaceOrder()
                                    }}
                                >
                                    Place Order
                                </button>
                            </div>
                        </div>

                        {/* WhatsApp Contact Section */}
                        <div className="payment-section">
                            <div className="whatsapp-section" onClick={() => setShowWhatsApp(!showWhatsApp)}>
                                <div className="whatsapp-header">
                                    <span>Contact Us WhatsApp For this Order</span>
                                    <i className={`fas fa-chevron-${showWhatsApp ? "up" : "down"}`}></i>
                                </div>
                                {showWhatsApp && (
                                    <div className="whatsapp-content">
                                        <p>Click the button below to contact us on WhatsApp for any queries regarding this order.</p>
                                        <a
                                            href="https://wa.me/01140234444"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn whatsapp-btn"
                                        >
                                            <i className="fab fa-whatsapp me-2"></i>
                                            Contact on WhatsApp
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-5">
                        <div className="payment-illustration">
                            <img src="/payment.png" alt="Payment Illustration" className="img-fluid" />
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}
