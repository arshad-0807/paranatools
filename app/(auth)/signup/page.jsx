"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function SignupPage() {
    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        email: "",
    })
    const [isLoading, setIsLoading] = useState(false)
    const [acceptTerms, setAcceptTerms] = useState(false)
    const router = useRouter();
    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSignup = async (e) => {
        e.preventDefault()
        if (!acceptTerms) {
            alert("Please accept Terms & Conditions")
            return
        }

        setIsLoading(true)

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            router.push("/")
        }, 2000)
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
                        {/* Signup Form */}
                        <form onSubmit={handleSignup}>
                            <div className="mb-3">
                                <div className="position-relative">
                                    <i
                                        className="fas fa-user position-absolute"
                                        style={{
                                            left: "15px",
                                            top: "50%",
                                            transform: "translateY(-50%)",
                                            color: "#992929",
                                            fontSize: "16px",
                                        }}
                                    ></i>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        placeholder="Name*"
                                        value={formData.name}
                                        onChange={handleInputChange}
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

                            <div className="mb-3">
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
                                        name="mobile"
                                        className="form-control"
                                        placeholder="Mobile Number*"
                                        value={formData.mobile}
                                        onChange={handleInputChange}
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

                            <div className="mb-3">
                                <div className="position-relative">
                                    <i
                                        className="fas fa-envelope position-absolute"
                                        style={{
                                            left: "15px",
                                            top: "50%",
                                            transform: "translateY(-50%)",
                                            color: "#992929",
                                            fontSize: "16px",
                                        }}
                                    ></i>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Email*"
                                        value={formData.email}
                                        onChange={handleInputChange}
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

                            <div className="mb-4 text-end">
                                <div className="form-check d-inline-flex align-items-center">
                                    <input
                                        className="form-check-input me-2"
                                        type="checkbox"
                                        id="acceptTerms"
                                        checked={acceptTerms}
                                        onChange={(e) => setAcceptTerms(e.target.checked)}
                                        style={{ accentColor: "#992929" }}
                                    />
                                    <label
                                        className="form-check-label"
                                        htmlFor="acceptTerms"
                                        style={{ fontSize: "12px", color: "#992929" }}
                                    >
                                        <Link href="/terms" style={{ color: "#992929", textDecoration: "underline" }}>
                                            T&C Apply
                                        </Link>
                                    </label>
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
                                        Creating Account...
                                    </>
                                ) : (
                                    "SIGNUP"
                                )}
                            </button>
                        </form>

                        {/* Login Link */}
                        <p className="mb-0" style={{ fontSize: "14px", color: "#666" }}>
                            Already have an account?{" "}
                            <Link
                                href="/login"
                                style={{
                                    color: "#992929",
                                    textDecoration: "underline",
                                    fontWeight: "500",
                                }}
                            >
                                Log in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
