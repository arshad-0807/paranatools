"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { sendOTP } from "../../../lib/api/auth"
import { toast } from "sonner"


export default function LoginPage() {
    const [mobileNumber, setMobileNumber] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()
    const handleLogin = async (e) => {
        e.preventDefault()

        if (!mobileNumber || mobileNumber.length < 10) {
            toast.error("Please enter a valid mobile number")
            return
        }

        setIsLoading(true)

        try {
            const result = await sendOTP(mobileNumber)

            if (result.success) {
                localStorage.setItem("authMobile", mobileNumber)
                toast.success("Otp Sent")
                router.push("/otp")
            } else {
                toast.error(result.message)
            }
        } catch (error) {
            toast.error("Something went wrong. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }
    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-4 col-lg-3">
                    <div
                        className="parana-card text-center"
                        style={{
                            backgroundColor: "white",
                            borderRadius: "20px",
                            padding: "40px 30px",
                            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                            border: "none",
                        }}
                    >
                        {/* Welcome Text */}
                        <h2
                            className="mb-4"
                            style={{
                                color: "#992929",
                                fontSize: "24px",
                                fontWeight: "600",
                                lineHeight: "1.3",
                            }}
                        >
                            Welcome Back To
                            <br />
                            Parana
                        </h2>

                        {/* Login Form */}
                        <form onSubmit={handleLogin}>
                            <div className="mb-4">
                                <div className="position-relative">
                                    <i
                                        className="fas fa-mobile-alt position-absolute"
                                        style={{
                                            left: "15px",
                                            top: "50%",
                                            transform: "translateY(-50%)",
                                            color: "#992929",
                                            fontSize: "16px",
                                        }}
                                    ></i>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        placeholder="Enter Mobile Number"
                                        value={mobileNumber}
                                        onChange={(e) => setMobileNumber(e.target.value)}
                                        required
                                        style={{
                                            paddingLeft: "45px",
                                            paddingRight: "15px",
                                            height: "50px",
                                            border: "2px solid #992929",
                                            borderRadius: "25px",
                                            fontSize: "14px",
                                            backgroundColor: "transparent",
                                        }}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="btn w-100 mb-4"
                                style={{
                                    backgroundColor: "transparent",
                                    border: "2px solid #992929",
                                    color: "#992929",
                                    height: "50px",
                                    borderRadius: "25px",
                                    fontSize: "16px",
                                    fontWeight: "600",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = "#992929"
                                    e.target.style.color = "white"
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = "transparent"
                                    e.target.style.color = "#992929"
                                }}
                            >
                                {isLoading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                        Logging in...
                                    </>
                                ) : (
                                    "Login"
                                )}
                            </button>
                        </form>

                        {/* Sign Up Link */}
                        <p className="mb-0" style={{ fontSize: "14px", color: "#666" }}>
                            Don't have An Account?{" "}
                            <Link
                                href="/signup"
                                style={{
                                    color: "#992929",
                                    textDecoration: "underline",
                                    fontWeight: "500",
                                }}
                            >
                                Sign Up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
