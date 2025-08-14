// "use client"

// import { useRouter } from "next/navigation"
// import { useState, useRef, useEffect } from "react"

// export default function OTPPage() {
//     const [otp, setOtp] = useState(["", "", "", ""])
//     const [isLoading, setIsLoading] = useState(false)
//     const [resendTimer, setResendTimer] = useState(56)
//     const inputRefs = useRef([])
//     const router = useRouter();
//     useEffect(() => {
//         if (resendTimer > 0) {
//             const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
//             return () => clearTimeout(timer)
//         }
//     }, [resendTimer])

//     const handleOtpChange = (index, value) => {
//         if (value.length <= 1 && /^\d*$/.test(value)) {
//             const newOtp = [...otp]
//             newOtp[index] = value
//             setOtp(newOtp)

//             // Auto focus next input
//             if (value && index < 3) {
//                 inputRefs.current[index + 1].focus()
//             }
//         }
//     }

//     const handleKeyDown = (index, e) => {
//         if (e.key === "Backspace" && !otp[index] && index > 0) {
//             inputRefs.current[index - 1].focus()
//         }
//     }

//     const handleSubmit = async (e) => {
//         e.preventDefault()
//         const otpValue = otp.join("")

//         if (otpValue.length !== 4) {
//             alert("Please enter complete OTP")
//             return
//         }

//         setIsLoading(true)

//         // Simulate API call
//         setTimeout(() => {
//             setIsLoading(false)
//             router.push("/")
//         }, 2000)
//     }

//     const handleResendOTP = () => {
//         setResendTimer(60)
//         // API call to resend OTP
//         console.log("Resending OTP...")
//     }

//     return (
//         <div className="container">
//             <div className="row justify-content-center">
//                 <div className="col-md-5 col-lg-4">
//                     <div
//                         className="text-center"
//                         style={{
//                             backgroundColor: "#992929",
//                             borderRadius: "20px",
//                             padding: "40px 30px",
//                             color: "white",
//                             boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
//                         }}
//                     >
//                         <h2 className="mb-3" style={{ fontSize: "22px", fontWeight: "600" }}>
//                             Enter the Verification Code
//                         </h2>

//                         <p className="mb-4" style={{ fontSize: "14px", opacity: "0.9" }}>
//                             Enter the 4 Digit Number That We send to
//                             <br />
//                             <strong>(+91) 9876543210</strong>
//                         </p>

//                         <form onSubmit={handleSubmit}>
//                             <div className="d-flex justify-content-center gap-3 mb-3">
//                                 {otp.map((digit, index) => (
//                                     <input
//                                         key={index}
//                                         ref={(el) => (inputRefs.current[index] = el)}
//                                         type="text"
//                                         maxLength="1"
//                                         value={digit}
//                                         onChange={(e) => handleOtpChange(index, e.target.value)}
//                                         onKeyDown={(e) => handleKeyDown(index, e)}
//                                         className="form-control text-center"
//                                         style={{
//                                             width: "60px",
//                                             height: "60px",
//                                             fontSize: "24px",
//                                             fontWeight: "bold",
//                                             border: "none",
//                                             borderRadius: "10px",
//                                             backgroundColor: "white",
//                                             color: "#333",
//                                         }}
//                                     />
//                                 ))}
//                             </div>

//                             <div className="mb-4">
//                                 {resendTimer > 0 ? (
//                                     <p className="mb-0" style={{ fontSize: "14px", opacity: "0.8" }}>
//                                         OTP Resent: {resendTimer}
//                                     </p>
//                                 ) : (
//                                     <button
//                                         type="button"
//                                         onClick={handleResendOTP}
//                                         className="btn btn-link text-white p-0"
//                                         style={{ fontSize: "14px", textDecoration: "underline" }}
//                                     >
//                                         Resend OTP
//                                     </button>
//                                 )}
//                             </div>

//                             <button
//                                 type="submit"
//                                 disabled={isLoading}
//                                 className="btn w-100"
//                                 style={{
//                                     backgroundColor: "white",
//                                     color: "#992929",
//                                     height: "50px",
//                                     borderRadius: "25px",
//                                     fontSize: "16px",
//                                     fontWeight: "600",
//                                     border: "none",
//                                     transition: "all 0.3s ease",
//                                     border: "2px solid rgb(167, 62, 62)",
//                                     marginBottom: "-6rem",
//                                     position: "relative",
//                                     zIndex: "100000"
//                                 }}
//                             >
//                                 {isLoading ? (
//                                     <>
//                                         <span className="spinner-border spinner-border-sm me-2" role="status"></span>
//                                         Verifying...
//                                     </>
//                                 ) : (
//                                     "SUBMIT"
//                                 )}
//                             </button>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </div >
//     )
// }
"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { verifyOTP, resendOTP } from "../../../lib/api/auth"
import { toast } from "sonner"
import Cookies from "js-cookie"
export default function OTPPage() {
    const [otp, setOtp] = useState(["", "", "", ""])
    const [isLoading, setIsLoading] = useState(false)
    const [resendTimer, setResendTimer] = useState(59)
    const [error, setError] = useState("")
    const [mobileNumber, setMobileNumber] = useState("")
    const inputRefs = useRef([])
    const router = useRouter()
    useEffect(() => {
        const mobile = localStorage.getItem("authMobile")

        if (!mobile) {
            router.push("/login")
            return
        }

        setMobileNumber(mobile)
    }, [router])

    useEffect(() => {
        if (resendTimer > 0) {
            const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
            return () => clearTimeout(timer)
        }
    }, [resendTimer])

    const handleOtpChange = (index, value) => {
        if (value.length <= 1 && /^\d*$/.test(value)) {
            const newOtp = [...otp]
            newOtp[index] = value
            setOtp(newOtp)

            // Auto focus next input
            if (value && index < 3) {
                inputRefs.current[index + 1].focus()
            }
        }
    }

    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus()
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const otpValue = otp.join("")

        if (otpValue.length !== 4) {
            toast.error("Please enter complete OTP") // Using toast instead of setError
            return
        }

        setIsLoading(true)

        try {
            const result = await verifyOTP(mobileNumber, otpValue)

            if (result.success) {
                Cookies.set("authToken", result.token)

                // Clear temporary auth data
                localStorage.removeItem("authMobile")

                toast.success(result.message) // Show success toast
                router.push("/")
            } else {
                toast.error(result.message) // Using toast instead of setError
            }
        } catch (error) {
            toast.error("Something went wrong. Please try again.") // Using toast instead of setError
        } finally {
            setIsLoading(false)
        }
    }

    const handleResendOTP = async () => {
        try {
            const result = await resendOTP(mobileNumber)

            if (result.success) {
                setResendTimer(60)
                toast.success(result.message) // Show success toast
            } else {
                toast.error(result.message) // Using toast instead of setError
            }
        } catch (error) {
            toast.error("Failed to resend OTP. Please try again.") // Using toast instead of setError
        }
    }
    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-5 col-lg-4">
                    <div
                        className="text-center"
                        style={{
                            backgroundColor: "#A73E3E",
                            borderRadius: "20px",
                            padding: "40px 30px",
                            color: "white",
                            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                        }}
                    >
                        <h2 className="mb-3" style={{ fontSize: "22px", fontWeight: "600" }}>
                            Enter the Verification Code
                        </h2>

                        <p className="mb-4" style={{ fontSize: "14px", opacity: "0.9" }}>
                            Enter the 4 Digit Number That We send to
                            <br />
                            <strong>(+91) {mobileNumber}</strong>
                        </p>

                        {error && (
                            <div className="alert alert-danger mb-3" style={{ fontSize: "14px" }}>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="d-flex justify-content-center gap-3 mb-3">
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={(el) => (inputRefs.current[index] = el)}
                                        type="text"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        className="form-control text-center"
                                        style={{
                                            width: "60px",
                                            height: "60px",
                                            fontSize: "24px",
                                            fontWeight: "bold",
                                            border: "none",
                                            borderRadius: "10px",
                                            backgroundColor: "white",
                                            color: "#333",
                                        }}
                                    />
                                ))}
                            </div>

                            <div className="mb-4">
                                {resendTimer > 0 ? (
                                    <p className="mb-0" style={{ fontSize: "14px", opacity: "0.8" }}>
                                        OTP Resent: {resendTimer}
                                    </p>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleResendOTP}
                                        className="btn btn-link text-white p-0"
                                        style={{ fontSize: "14px", textDecoration: "underline" }}
                                    >
                                        Resend OTP
                                    </button>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="btn w-100"
                                style={{
                                    backgroundColor: "white",
                                    color: "#A73E3E",
                                    height: "50px",
                                    borderRadius: "25px",
                                    fontSize: "16px",
                                    fontWeight: "600",
                                    border: "none",
                                    transition: "all 0.3s ease",
                                }}
                            >
                                {isLoading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                        Verifying...
                                    </>
                                ) : (
                                    "VERIFY OTP"
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
