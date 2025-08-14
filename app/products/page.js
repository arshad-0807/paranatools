"use client"

import { useState, useEffect } from "react"
import { toast } from "sonner"
import Link from "next/link"
import { homeAPI } from "../../lib/api/home"
import { useCart } from "../context/CartContext"

export default function AllProducts() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [currentPage, setCurrentPage] = useState(1)
    const [paginationData, setPaginationData] = useState(null)
    const [addingProducts, setAddingProducts] = useState(new Set())

    // Cart context
    const { addToCart } = useCart()

    // Fetch products data
    useEffect(() => {
        fetchProducts(currentPage)
    }, [currentPage])

    const fetchProducts = async (page) => {
        try {
            setLoading(true)
            const response = await homeAPI.getHomeScreenData(page)

            if (response.success) {
                const transformedProducts = homeAPI.transformProductData(response.data.random_product.data)
                setProducts(transformedProducts)
                setPaginationData(response.data.random_product)
            } else {
                toast.error(response.message || "Failed to load products")
            }
        } catch (error) {
            toast.error("Failed to load products")
            console.error("Error fetching products:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleAddToCart = async (productId) => {
        if (addingProducts.has(productId)) {
            return
        }

        setAddingProducts((prev) => new Set(prev).add(productId))

        try {
            const success = await addToCart(productId, 1)
            if (success) {
                // Cart context handles the success message
            }
        } finally {
            setAddingProducts((prev) => {
                const newSet = new Set(prev)
                newSet.delete(productId)
                return newSet
            })
        }
    }

    const handlePageChange = (page) => {
        if (page !== currentPage && page >= 1 && page <= (paginationData?.last_page || 1)) {
            setCurrentPage(page)
            window.scrollTo({ top: 0, behavior: "smooth" })
        }
    }

    const renderPaginationButtons = () => {
        if (!paginationData) return null

        const { current_page, last_page } = paginationData
        const buttons = []

        // Previous button
        if (current_page > 1) {
            buttons.push(
                <button key="prev" className="all-products-pagination-btn" onClick={() => handlePageChange(current_page - 1)}>
                    Previous
                </button>,
            )
        }

        // Page numbers (show first 3, current page area, and last 3)
        const showPages = []

        // Always show first 3 pages
        for (let i = 1; i <= Math.min(3, last_page); i++) {
            showPages.push(i)
        }

        // Show current page area (current - 1, current, current + 1)
        if (current_page > 4) {
            showPages.push("...")
            for (let i = Math.max(1, current_page - 1); i <= Math.min(last_page, current_page + 1); i++) {
                if (!showPages.includes(i)) {
                    showPages.push(i)
                }
            }
        }

        // Show last 3 pages
        if (current_page < last_page - 3) {
            if (!showPages.includes("...")) {
                showPages.push("...")
            }
            for (let i = Math.max(1, last_page - 2); i <= last_page; i++) {
                if (!showPages.includes(i)) {
                    showPages.push(i)
                }
            }
        }

        // Render page buttons
        showPages.forEach((page, index) => {
            if (page === "...") {
                buttons.push(
                    <span key={`ellipsis-${index}`} className="all-products-pagination-ellipsis">
                        ...
                    </span>,
                )
            } else {
                buttons.push(
                    <button
                        key={page}
                        className={`all-products-pagination-btn ${page === current_page ? "active" : ""}`}
                        onClick={() => handlePageChange(page)}
                    >
                        {page}
                    </button>,
                )
            }
        })

        // Next button
        if (current_page < last_page) {
            buttons.push(
                <button key="next" className="all-products-pagination-btn" onClick={() => handlePageChange(current_page + 1)}>
                    Next
                </button>,
            )
        }

        return buttons
    }

    return (
        <div className="all-products-page">
            {/* Header Section */}
            <section className="all-products-header">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-8">
                            <h1 className="all-products-title">All Products</h1>
                            <p className="all-products-subtitle">
                                {paginationData
                                    ? `Showing ${paginationData.from}-${paginationData.to} of ${paginationData.total} products`
                                    : "Loading products..."}
                            </p>
                        </div>
                        <div className="col-md-4 text-md-end">
                            <Link href="/" className="all-products-back-btn">
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="all-products-grid-section">
                <div className="container">
                    {loading ? (
                        <div className="all-products-loading">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p className="mt-3">Loading products...</p>
                        </div>
                    ) : (
                        <>
                            <div className="all-products-grid">
                                {products.map((product) => (
                                    <div key={product.id} className="all-products-card">
                                        {product.discount && <span className="all-products-discount-badge">{product.discount}</span>}

                                        <Link href={`/product/${product.id}`} className="all-products-image-link">
                                            <div className="all-products-image-container">
                                                <img
                                                    src={product.image || "/placeholder.svg"}
                                                    alt={product.name}
                                                    className="all-products-image"
                                                />
                                            </div>
                                        </Link>

                                        <div className="all-products-info">
                                            <Link href={`/product/${product.id}`} className="all-products-title-link">
                                                <h6 className="all-products-product-title">{product.name}</h6>
                                            </Link>

                                            <div className="all-products-rating">
                                                <div className="all-products-stars">
                                                    {[...Array(5)].map((_, i) => (
                                                        <span
                                                            key={i}
                                                            className={
                                                                i < Math.floor(product.rating) ? "all-products-star filled" : "all-products-star"
                                                            }
                                                        >
                                                            ★
                                                        </span>
                                                    ))}
                                                </div>
                                                <span className="all-products-review-count">({product.reviews})</span>
                                            </div>

                                            <div className="all-products-pricing">
                                                <div className="all-products-price-section">
                                                    <span className="all-products-current-price">₹{product.price.toLocaleString()}</span>
                                                    {product.originalPrice && (
                                                        <span className="all-products-original-price">
                                                            ₹{product.originalPrice.toLocaleString()}
                                                        </span>
                                                    )}
                                                </div>
                                                <span className="all-products-min-qty">M.Q: {product.minQty}</span>
                                            </div>

                                            <button
                                                className="all-products-add-to-cart-btn"
                                                onClick={() => handleAddToCart(product.id)}
                                                disabled={addingProducts.has(product.id)}
                                            >
                                                {addingProducts.has(product.id) ? "Adding..." : "Add to Cart"}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {paginationData && paginationData.last_page > 1 && (
                                <div className="all-products-pagination">
                                    <div className="all-products-pagination-info">
                                        <span>
                                            Page {paginationData.current_page} of {paginationData.last_page}
                                        </span>
                                    </div>
                                    <div className="all-products-pagination-controls">{renderPaginationButtons()}</div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
            <style>
                {`
                
                /* All Products Page Styles */
.all-products-page {
  min-height: 100vh;
  background: #fafafa;
}

.all-products-header {
  background: white;
  padding: 2rem 0;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 2rem;
}

.all-products-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.all-products-subtitle {
  color: #6b7280;
  font-size: 1.1rem;
  margin: 0;
}

.all-products-back-btn {
  background: var(--primary-color);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s;
}

.all-products-back-btn:hover {
  background: #dc2626;
  color: white;
  text-decoration: none;
}

.view-all-btn {
  background: var(--primary-color);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.view-all-btn:hover {
  background: #dc2626;
  color: white;
  text-decoration: none;
}

/* Products Grid */
.all-products-grid-section {
  padding: 0 0 3rem 0;
}

.all-products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

/* Mobile: 2 cards per row */
@media (max-width: 768px) {
  .all-products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .all-products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
}

/* Product Card */
.all-products-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.all-products-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.all-products-discount-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: #16a34a;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  z-index: 2;
}

.all-products-image-link {
  text-decoration: none;
  display: block;
}

.all-products-image-container {
  width: 100%;
  height: 200px;
  overflow: hidden;
  position: relative;
}

.all-products-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.all-products-card:hover .all-products-image {
  transform: scale(1.05);
}

.all-products-info {
  padding: 1rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.all-products-title-link {
  text-decoration: none;
  color: inherit;
}

.all-products-title-link:hover {
  text-decoration: none;
  color: var(--primary-color);
}

.all-products-product-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.75rem;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.all-products-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.all-products-stars {
  display: flex;
  gap: 0.1rem;
}

.all-products-star {
  color: #d1d5db;
  font-size: 0.875rem;
}

.all-products-star.filled {
  color: #fbbf24;
}

.all-products-review-count {
  font-size: 0.8rem;
  color: #6b7280;
}

.all-products-pricing {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.all-products-price-section {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.all-products-current-price {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--primary-color);
}

.all-products-original-price {
  font-size: 0.85rem;
  color: #9ca3af;
  text-decoration: line-through;
}

.all-products-min-qty {
  font-size: 0.8rem;
  color: #6b7280;
  font-weight: 500;
}

.all-products-add-to-cart-btn {
  background: var(--primary-color);
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: auto;
}

.all-products-add-to-cart-btn:hover:not(:disabled) {
  background: #dc2626;
}

.all-products-add-to-cart-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

/* Loading State */
.all-products-loading {
  text-align: center;
  padding: 4rem 0;
}

/* Pagination */
.all-products-pagination {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 2rem 0;
  border-top: 1px solid #e5e7eb;
  background: white;
  border-radius: 12px;
  margin-top: 2rem;
}

.all-products-pagination-info {
  color: #6b7280;
  font-size: 0.9rem;
}

.all-products-pagination-controls {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
}

.all-products-pagination-btn {
  background: white;
  border: 1px solid #d1d5db;
  color: #374151;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.9rem;
  min-width: 40px;
}

.all-products-pagination-btn:hover {
  background: #f3f4f6;
  border-color: #9ca3af;
}

.all-products-pagination-btn.active {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
}

.all-products-pagination-ellipsis {
  padding: 0.5rem 0.75rem;
  color: #6b7280;
  font-size: 0.9rem;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .all-products-title {
    font-size: 2rem;
  }
  
  .all-products-subtitle {
    font-size: 1rem;
  }
  
  .all-products-image-container {
    height: 150px;
  }
  
  .all-products-info {
    padding: 0.75rem;
  }
  
  .all-products-product-title {
    font-size: 0.85rem;
  }
  
  .all-products-current-price {
    font-size: 1rem;
  }
  
  .all-products-pagination-controls {
    gap: 0.25rem;
  }
  
  .all-products-pagination-btn {
    padding: 0.4rem 0.6rem;
    font-size: 0.8rem;
    min-width: 35px;
  }
}
                `}
            </style>
        </div>
    )
}
