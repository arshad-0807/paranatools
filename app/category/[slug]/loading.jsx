"use client"

import { useState } from "react"
import Link from "next/link"
import {
    Search,
    ShoppingCart,
    Heart,
    User,
    Menu,
    X,
    Smartphone,
    Settings,
    Wrench,
    Battery,
    Plug,
    Cpu,
    Puzzle,
    Monitor,
} from "lucide-react"

export default function Header() {
    const [searchQuery, setSearchQuery] = useState("")
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const categories = [
        { name: "CARE OG", slug: "care-og", icon: Smartphone },
        { name: "Machines", slug: "machines", icon: Settings },
        { name: "Tools", slug: "tools", icon: Wrench },
        { name: "Batteries", slug: "batteries", icon: Battery },
        { name: "Accessories", slug: "accessories", icon: Plug },
        { name: "IC Reballing", slug: "ic-reballing", icon: Cpu },
        { name: "Spare Parts", slug: "spare-parts", icon: Puzzle },
        { name: "Touch Glass", slug: "touch-glass", icon: Monitor },
    ]

    return (
        <header className="parana-header bg-white shadow-sm sticky-top">
            <div className="container-fluid">
                {/* Top Header Row */}
                <div className="row align-items-center py-3">
                    {/* Logo */}
                    <div className="col-6 col-md-2">
                        <Link href="/" className="parana-logo text-decoration-none d-flex align-items-center">
                            <img
                                src="/images/logo.png"
                                alt="Parana Logo"
                                width={120}
                                height={40}
                                className="img-fluid"
                                style={{ maxHeight: "35px", width: "auto" }}
                            />
                        </Link>
                    </div>

                    {/* Search Bar - Hidden on mobile */}
                    <div className="col-md-7 d-none d-md-block">
                        <div className="position-relative">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search for Mobile Equipment, Accessories..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{
                                    height: "45px",
                                    paddingLeft: "20px",
                                    paddingRight: "50px",
                                    border: "1px solid #ddd",
                                    borderRadius: "25px",
                                    fontSize: "14px",
                                    backgroundColor: "#f8f9fa",
                                }}
                            />
                            <button
                                className="btn position-absolute top-50 end-0 translate-middle-y me-3 border-0 bg-transparent p-0"
                                style={{ width: "20px", height: "20px" }}
                            >
                                <Search size={16} className="text-muted" />
                            </button>
                        </div>
                    </div>

                    {/* Right Icons */}
                    <div className="col-6 col-md-3">
                        <div className="d-flex align-items-center justify-content-end gap-3">
                            {/* Mobile Menu Toggle */}
                            <button
                                className="btn d-md-none p-0 border-0 bg-transparent"
                                onClick={toggleMenu}
                                aria-label="Toggle menu"
                            >
                                {isMenuOpen ? (
                                    <X size={24} style={{ color: "#A73E3E" }} />
                                ) : (
                                    <Menu size={24} style={{ color: "#A73E3E" }} />
                                )}
                            </button>

                            {/* Desktop Icons */}
                            <div className="d-none d-md-flex align-items-center gap-3">
                                <div className="position-relative">
                                    <ShoppingCart size={20} style={{ color: "#333" }} />
                                    <span
                                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                                        style={{
                                            backgroundColor: "#A73E3E",
                                            fontSize: "10px",
                                            minWidth: "18px",
                                            height: "18px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        3
                                    </span>
                                </div>
                                <Heart size={20} style={{ color: "#333" }} />
                                <User size={20} style={{ color: "#333" }} />
                            </div>

                            {/* Mobile Icons */}
                            <div className="d-md-none d-flex align-items-center gap-2">
                                <div className="position-relative">
                                    <ShoppingCart size={18} style={{ color: "#333" }} />
                                    <span
                                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                                        style={{
                                            backgroundColor: "#A73E3E",
                                            fontSize: "8px",
                                            minWidth: "14px",
                                            height: "14px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        3
                                    </span>
                                </div>
                                <User size={18} style={{ color: "#333" }} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Search Bar */}
                <div className={`row d-md-none mb-3 ${isMenuOpen ? "d-block" : "d-none"}`}>
                    <div className="col-12">
                        <div className="position-relative">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search for Mobile Equipment, Accessories..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{
                                    height: "40px",
                                    paddingLeft: "15px",
                                    paddingRight: "40px",
                                    border: "1px solid #ddd",
                                    borderRadius: "20px",
                                    fontSize: "14px",
                                    backgroundColor: "#f8f9fa",
                                }}
                            />
                            <button
                                className="btn position-absolute top-50 end-0 translate-middle-y me-2 border-0 bg-transparent p-0"
                                style={{ width: "20px", height: "20px" }}
                            >
                                <Search size={16} className="text-muted" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Navigation Menu */}
                <div className={`row ${isMenuOpen ? "d-block" : "d-none d-md-block"}`}>
                    <div className="col-12">
                        <nav className="parana-navbar py-3 border-top">
                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                {/* Desktop Navigation */}
                                <div className="d-none d-lg-flex align-items-center gap-4 flex-grow-1">
                                    {categories.map((category) => {
                                        const IconComponent = category.icon
                                        return (
                                            <Link
                                                key={category.slug}
                                                href={`/category/${category.slug}`}
                                                className="parana-nav-category text-center text-decoration-none"
                                            >
                                                <IconComponent className="d-block mb-1 mx-auto" size={18} style={{ color: "#A73E3E" }} />
                                                <small className="fw-medium" style={{ fontSize: "12px", color: "#333" }}>
                                                    {category.name}
                                                </small>
                                            </Link>
                                        )
                                    })}
                                </div>

                                {/* Mobile Navigation */}
                                <div className="d-lg-none w-100">
                                    <div className="row g-3">
                                        {categories.map((category) => {
                                            const IconComponent = category.icon
                                            return (
                                                <div key={category.slug} className="col-4 col-sm-3">
                                                    <Link
                                                        href={`/category/${category.slug}`}
                                                        className="parana-nav-category text-center p-2 d-block text-decoration-none"
                                                    >
                                                        <IconComponent className="d-block mb-1 mx-auto" size={16} style={{ color: "#A73E3E" }} />
                                                        <small className="fw-medium" style={{ fontSize: "11px", color: "#333" }}>
                                                            {category.name}
                                                        </small>
                                                    </Link>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>

                                {/* View All Button */}
                                <button
                                    className="btn btn-sm"
                                    style={{
                                        backgroundColor: "#A73E3E",
                                        color: "white",
                                        border: "none",
                                        borderRadius: "20px",
                                        padding: "8px 20px",
                                        fontSize: "12px",
                                        fontWeight: "500",
                                    }}
                                >
                                    View All
                                </button>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    )
}
