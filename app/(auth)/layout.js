

import Image from "next/image"
import Footer from "../components/Footer"
import "../globals.css"


export default function AuthLayout({ children }) {

    return (
        <div className="min-vh-100 d-flex flex-column">
            {/* Auth Header */}
            <header className="auth-header" style={{ backgroundColor: "#992929", position: "relative" }}>
                <div className="container-fluid">
                    <div style={{ height: "120px", position: "relative" }}>
                        {/* Decorative shapes */}
                        <div
                            className="position-absolute"
                            style={{
                                width: "100px",
                                height: "100px",
                                backgroundColor: "rgba(255,255,255,0.1)",
                                borderRadius: "50%",
                                top: "10px",
                                left: "10%",
                            }}
                        ></div>
                        <div
                            className="position-absolute"
                            style={{
                                width: "60px",
                                height: "60px",
                                backgroundColor: "rgba(255,255,255,0.1)",
                                borderRadius: "50%",
                                top: "20px",
                                right: "15%",
                            }}
                        ></div>
                        <div
                            className="position-absolute"
                            style={{
                                width: "80px",
                                height: "80px",
                                backgroundColor: "rgba(255,255,255,0.1)",
                                borderRadius: "50%",
                                bottom: "10px",
                                left: "20%",
                            }}
                        ></div>
                        <div
                            className="position-absolute"
                            style={{
                                width: "120px",
                                height: "120px",
                                backgroundColor: "rgba(255,255,255,0.1)",
                                borderRadius: "50%",
                                bottom: "-20px",
                                right: "10%",
                            }}
                        ></div>
                    </div>
                </div>

                {/* Circular Logo */}
                <div
                    className="position-absolute start-50 translate-middle-x"
                    style={{
                        bottom: "-60px",
                        width: "120px",
                        height: "120px",
                        backgroundColor: "white",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                        zIndex: 10,
                    }}
                >
                    {/* <span
                        className="fw-bold"
                        style={{
                            fontSize: "18px",
                            color: "#333",
                            letterSpacing: "1px",
                        }}
                    >
                        PARANA
                    </span> */}
                    <img src="/logo-text.png" width={120} height={120} alt="parana" />
                </div>
            </header>

            {/* Main Content */}
            <main
                className="flex-grow-1 d-flex align-items-center justify-content-center"
                style={{ paddingTop: "80px", paddingBottom: "40px", backgroundColor: "#f8f9fa" }}
            >
                {children}
            </main>

            {/* Footer */}
            <Footer />
        </div>
    )
}
