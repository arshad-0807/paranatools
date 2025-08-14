// "use client"

// import { useState } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { ArrowLeft, Search, ShoppingCart, Filter, MoreHorizontal, Grid3X3, List } from "lucide-react"

// // Mock data - in real app this would come from API
// const categoryData = {
//     tools: {
//         name: "Tools",
//         resultCount: 37,
//         products: [
//             {
//                 id: 1,
//                 name: "Professional Power Drill Set",
//                 image: "/category.png",
//                 rating: 4.2,
//                 reviews: 24,
//                 price: 2499,
//                 originalPrice: 3299,
//                 discount: "Save 24%",
//                 minQty: 1,
//             },
//             {
//                 id: 2,
//                 name: "Heavy Duty Hammer",
//                 image: "/category.png",
//                 rating: 4.8,
//                 reviews: 156,
//                 price: 899,
//                 originalPrice: 1199,
//                 discount: "Save 25%",
//                 minQty: 2,
//             },
//             {
//                 id: 3,
//                 name: "Precision Screwdriver Set (12 Pcs)",
//                 image: "/category.png",
//                 rating: 4.3,
//                 reviews: 89,
//                 price: 1299,
//                 originalPrice: null,
//                 discount: null,
//                 minQty: 1,
//             },
//             {
//                 id: 4,
//                 name: "Adjustable Wrench Set",
//                 image: "/category.png",
//                 rating: 4.6,
//                 reviews: 203,
//                 price: 1799,
//                 originalPrice: 2299,
//                 discount: "Save 22%",
//                 minQty: 1,
//             },
//             // Duplicate products to show more items
//             {
//                 id: 5,
//                 name: "Professional Power Drill Set",
//                 image: "/category.png",
//                 rating: 4.2,
//                 reviews: 24,
//                 price: 2499,
//                 originalPrice: 3299,
//                 discount: "Save 24%",
//                 minQty: 1,
//             },
//             {
//                 id: 6,
//                 name: "Heavy Duty Hammer",
//                 image: "/category.png",
//                 rating: 4.8,
//                 reviews: 156,
//                 price: 899,
//                 originalPrice: 1199,
//                 discount: "Save 25%",
//                 minQty: 2,
//             },
//             {
//                 id: 7,
//                 name: "Precision Screwdriver Set (12 Pcs)",
//                 image: "/category.png",
//                 rating: 4.3,
//                 reviews: 89,
//                 price: 1299,
//                 originalPrice: null,
//                 discount: null,
//                 minQty: 1,
//             },
//             {
//                 id: 8,
//                 name: "Adjustable Wrench Set",
//                 image: "/category.png",
//                 rating: 4.6,
//                 reviews: 203,
//                 price: 1799,
//                 originalPrice: 2299,
//                 discount: "Save 22%",
//                 minQty: 1,
//             },
//             {
//                 id: 9,
//                 name: "Professional Power Drill Set",
//                 image: "/category.png",
//                 rating: 4.2,
//                 reviews: 24,
//                 price: 2499,
//                 originalPrice: 3299,
//                 discount: "Save 24%",
//                 minQty: 1,
//             },
//             {
//                 id: 10,
//                 name: "Heavy Duty Hammer",
//                 image: "/category.png",
//                 rating: 4.8,
//                 reviews: 156,
//                 price: 899,
//                 originalPrice: 1199,
//                 discount: "Save 25%",
//                 minQty: 2,
//             },
//             {
//                 id: 11,
//                 name: "Precision Screwdriver Set (12 Pcs)",
//                 image: "/category.png",
//                 rating: 4.3,
//                 reviews: 89,
//                 price: 1299,
//                 originalPrice: null,
//                 discount: null,
//                 minQty: 1,
//             },
//             {
//                 id: 12,
//                 name: "Adjustable Wrench Set",
//                 image: "/category.png",
//                 rating: 4.6,
//                 reviews: 203,
//                 price: 1799,
//                 originalPrice: 2299,
//                 discount: "Save 22%",
//                 minQty: 1,
//             },
//         ],
//     },
//     machines: {
//         name: "Machines",
//         resultCount: 24,
//         products: [
//             {
//                 id: 1,
//                 name: "LCD Screen Separator Machine",
//                 image: "/category.png",
//                 rating: 4.5,
//                 reviews: 32,
//                 price: 15999,
//                 originalPrice: 18999,
//                 discount: "Save 16%",
//                 minQty: 1,
//             },
//         ],
//     },
//     batteries: {
//         name: "Batteries",
//         resultCount: 18,
//         products: [
//             {
//                 id: 1,
//                 name: "iPhone Battery Replacement Kit",
//                 image: "/category.png",
//                 rating: 4.7,
//                 reviews: 89,
//                 price: 899,
//                 originalPrice: 1199,
//                 discount: "Save 25%",
//                 minQty: 5,
//             },
//         ],
//     },
// }

// export default function CategoryPage() {
//     const params = useParams()
//     const router = useRouter()
//     const [viewMode, setViewMode] = useState("grid")
//     const [sortBy, setSortBy] = useState("featured")

//     const slug = params.slug
//     const category = categoryData[slug]

//     if (!category) {
//         return (
//             <div className="container-fluid py-5 text-center">
//                 <h2>Category not found</h2>
//                 <button onClick={() => router.push("/")} className="btn btn-primary mt-3">
//                     Go Home
//                 </button>
//             </div>
//         )
//     }

//     return (
//         <>
//             {/* Category Page Header */}
//             <div className="category-header" style={{ backgroundColor: "#A73E3E", color: "white" }}>
//                 <div className="container-fluid">
//                     <div className="row align-items-center py-3">
//                         <div className="col-auto">
//                             <button
//                                 onClick={() => router.back()}
//                                 className="btn btn-link text-white p-0 me-3"
//                                 style={{ textDecoration: "none" }}
//                             >
//                                 <ArrowLeft size={20} />
//                             </button>
//                         </div>
//                         <div className="col">
//                             <h1 className="h4 mb-0 fw-bold">{category.name}</h1>
//                             <small className="opacity-75">Results ({category.resultCount})</small>
//                         </div>
//                         <div className="col-auto">
//                             <div className="d-flex align-items-center gap-3">
//                                 <button className="btn btn-link text-white p-0">
//                                     <Search size={20} />
//                                 </button>
//                                 <button className="btn btn-link text-white p-0 position-relative">
//                                     <ShoppingCart size={20} />
//                                     <span
//                                         className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark"
//                                         style={{ fontSize: "10px", minWidth: "18px", height: "18px" }}
//                                     >
//                                         3
//                                     </span>
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Filter and Sort Controls */}
//             <div className="py-3" style={{ backgroundColor: "#f8f9fa" }}>
//                 <div className="container-fluid">
//                     <div className="row align-items-center">
//                         <div className="col-auto">
//                             <button className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2">
//                                 <Filter size={16} />
//                                 Filter
//                             </button>
//                         </div>
//                         <div className="col-auto">
//                             <button className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-2">
//                                 <MoreHorizontal size={16} />
//                                 Sort
//                             </button>
//                         </div>
//                         <div className="col"></div>
//                         <div className="col-auto">
//                             <div className="btn-group" role="group">
//                                 <button
//                                     type="button"
//                                     className={`btn btn-sm ${viewMode === "grid" ? "btn-danger" : "btn-outline-secondary"}`}
//                                     onClick={() => setViewMode("grid")}
//                                 >
//                                     <Grid3X3 size={16} />
//                                 </button>
//                                 <button
//                                     type="button"
//                                     className={`btn btn-sm ${viewMode === "list" ? "btn-danger" : "btn-outline-secondary"}`}
//                                     onClick={() => setViewMode("list")}
//                                 >
//                                     <List size={16} />
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Products Grid */}
//             <section className="py-4">
//                 <div className="container-fluid">
//                     <div className={`row g-4 ${viewMode === "list" ? "row-cols-1" : "row-cols-2 row-cols-md-3 row-cols-lg-4"}`}>
//                         {category.products.map((product) => (
//                             <div key={product.id} className="col">
//                                 <div className="product-card h-100">
//                                     {product.discount && (
//                                         <span
//                                             className="discount-badge position-absolute top-0 start-0 m-2 px-2 py-1 bg-danger text-white rounded"
//                                             style={{ fontSize: "12px", zIndex: 2 }}
//                                         >
//                                             {product.discount}
//                                         </span>
//                                     )}

//                                     <div className="product-image-container position-relative overflow-hidden">
//                                         <img
//                                             src={product.image || "/placeholder.svg"}
//                                             alt={product.name}
//                                             className="product-image w-100"
//                                             style={{ height: "200px", objectFit: "cover" }}
//                                         />
//                                     </div>

//                                     <div className="product-info p-3">
//                                         <h6 className="product-title mb-2" style={{ fontSize: "14px", lineHeight: "1.3" }}>
//                                             {product.name}
//                                         </h6>

//                                         <div className="product-rating d-flex align-items-center gap-2 mb-2">
//                                             <div className="stars">
//                                                 {[...Array(5)].map((_, i) => (
//                                                     <span
//                                                         key={i}
//                                                         className={i < Math.floor(product.rating) ? "text-warning" : "text-muted"}
//                                                         style={{ fontSize: "12px" }}
//                                                     >
//                                                         ★
//                                                     </span>
//                                                 ))}
//                                             </div>
//                                             <span className="review-count text-muted" style={{ fontSize: "12px" }}>
//                                                 ({product.reviews})
//                                             </span>
//                                         </div>

//                                         <div className="product-pricing d-flex justify-content-between align-items-center mb-3">
//                                             <div className="price-section">
//                                                 <span className="current-price fw-bold text-danger" style={{ fontSize: "16px" }}>
//                                                     ₹{product.price.toLocaleString()}
//                                                 </span>
//                                                 {product.originalPrice && (
//                                                     <span
//                                                         className="original-price text-muted text-decoration-line-through ms-2"
//                                                         style={{ fontSize: "14px" }}
//                                                     >
//                                                         ₹{product.originalPrice.toLocaleString()}
//                                                     </span>
//                                                 )}
//                                             </div>
//                                             <span className="min-qty text-muted" style={{ fontSize: "12px" }}>
//                                                 M.Q. ({product.minQty})
//                                             </span>
//                                         </div>

//                                         <button className="btn btn-danger w-100 btn-sm fw-medium">Add to Cart</button>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Load More Button */}
//                     <div className="text-center mt-5">
//                         <button className="btn btn-outline-danger px-4 py-2">Load More Products</button>
//                     </div>
//                 </div>
//             </section>
//         </>
//     )
// }
"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Search, ShoppingCart, Filter, MoreHorizontal, Grid3X3, List } from "lucide-react"

// Mock data - in real app this would come from API
const categoryData = {
    tools: {
        name: "Tools",
        resultCount: 37,
        products: [
            {
                id: 1,
                name: "Professional Power Drill Set",
                image: "/category.png",
                rating: 4.2,
                reviews: 24,
                price: 2499,
                originalPrice: 3299,
                discount: "Save 24%",
                minQty: 1,
            },
            {
                id: 2,
                name: "Heavy Duty Hammer",
                image: "/category.png",
                rating: 4.8,
                reviews: 156,
                price: 899,
                originalPrice: 1199,
                discount: "Save 25%",
                minQty: 2,
            },
            {
                id: 3,
                name: "Precision Screwdriver Set (12 Pcs)",
                image: "/category.png",
                rating: 4.3,
                reviews: 89,
                price: 1299,
                originalPrice: null,
                discount: null,
                minQty: 1,
            },
            {
                id: 4,
                name: "Adjustable Wrench Set",
                image: "/category.png",
                rating: 4.6,
                reviews: 203,
                price: 1799,
                originalPrice: 2299,
                discount: "Save 22%",
                minQty: 1,
            },
            // Duplicate products to show more items
            {
                id: 5,
                name: "Professional Power Drill Set",
                image: "/category.png",
                rating: 4.2,
                reviews: 24,
                price: 2499,
                originalPrice: 3299,
                discount: "Save 24%",
                minQty: 1,
            },
            {
                id: 6,
                name: "Heavy Duty Hammer",
                image: "/category.png",
                rating: 4.8,
                reviews: 156,
                price: 899,
                originalPrice: 1199,
                discount: "Save 25%",
                minQty: 2,
            },
            {
                id: 7,
                name: "Precision Screwdriver Set (12 Pcs)",
                image: "/category.png",
                rating: 4.3,
                reviews: 89,
                price: 1299,
                originalPrice: null,
                discount: null,
                minQty: 1,
            },
            {
                id: 8,
                name: "Adjustable Wrench Set",
                image: "/category.png",
                rating: 4.6,
                reviews: 203,
                price: 1799,
                originalPrice: 2299,
                discount: "Save 22%",
                minQty: 1,
            },
            {
                id: 9,
                name: "Professional Power Drill Set",
                image: "/category.png",
                rating: 4.2,
                reviews: 24,
                price: 2499,
                originalPrice: 3299,
                discount: "Save 24%",
                minQty: 1,
            },
            {
                id: 10,
                name: "Heavy Duty Hammer",
                image: "/category.png",
                rating: 4.8,
                reviews: 156,
                price: 899,
                originalPrice: 1199,
                discount: "Save 25%",
                minQty: 2,
            },
            {
                id: 11,
                name: "Precision Screwdriver Set (12 Pcs)",
                image: "/category.png",
                rating: 4.3,
                reviews: 89,
                price: 1299,
                originalPrice: null,
                discount: null,
                minQty: 1,
            },
            {
                id: 12,
                name: "Adjustable Wrench Set",
                image: "/category.png",
                rating: 4.6,
                reviews: 203,
                price: 1799,
                originalPrice: 2299,
                discount: "Save 22%",
                minQty: 1,
            },
        ],
    },
    machines: {
        name: "Machines",
        resultCount: 24,
        products: [
            {
                id: 1,
                name: "LCD Screen Separator Machine",
                image: "/category.png",
                rating: 4.5,
                reviews: 32,
                price: 15999,
                originalPrice: 18999,
                discount: "Save 16%",
                minQty: 1,
            },
            // Add more machine products...
        ],
    },
    batteries: {
        name: "Batteries",
        resultCount: 18,
        products: [
            {
                id: 1,
                name: "iPhone Battery Replacement Kit",
                image: "/category.png",
                rating: 4.7,
                reviews: 89,
                price: 899,
                originalPrice: 1199,
                discount: "Save 25%",
                minQty: 5,
            },
            // Add more battery products...
        ],
    },
}

export default function CategoryPage() {
    const params = useParams()
    const router = useRouter()
    const [viewMode, setViewMode] = useState("grid")
    const [sortBy, setSortBy] = useState("featured")

    const slug = params.slug
    const category = categoryData[slug]


    // If category doesn't exist, show default or redirect
    if (!category) {
        return (
            <div className="container-fluid py-5 text-center">
                <h2>Category not found</h2>
                <button onClick={() => router.push("/")} className="btn btn-primary mt-3">
                    Go Home
                </button>
            </div>
        )
    }

    return (
        <>
            {/* Category Page Header */}
            <div className="category-header" style={{ backgroundColor: "#A73E3E", color: "white" }}>
                <div className="container-fluid">
                    <div className="row align-items-center py-3">
                        <div className="col-auto">
                            <button
                                onClick={() => router.back()}
                                className="btn btn-link text-white p-0 me-3"
                                style={{ textDecoration: "none" }}
                            >
                                <ArrowLeft size={20} />
                            </button>
                        </div>
                        <div className="col">
                            <h1 className="h4 mb-0 fw-bold">{category.name}</h1>
                            <small className="opacity-75">Results ({category.resultCount})</small>
                        </div>
                        <div className="col-auto">
                            <div className="d-flex align-items-center gap-3">
                                <button className="btn btn-link text-white p-0">
                                    <Search size={20} />
                                </button>
                                <button className="btn btn-link text-white p-0 position-relative">
                                    <ShoppingCart size={20} />
                                    <span
                                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark"
                                        style={{ fontSize: "10px", minWidth: "18px", height: "18px" }}
                                    >
                                        3
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter and Sort Controls */}
            <div className="py-3" style={{ backgroundColor: "#f8f9fa" }}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-auto">
                            <button className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2">
                                <Filter size={16} />
                                Filter
                            </button>
                        </div>
                        <div className="col-auto">
                            <button className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-2">
                                <MoreHorizontal size={16} />
                                Sort
                            </button>
                        </div>
                        <div className="col"></div>
                        <div className="col-auto">
                            <div className="btn-group" role="group">
                                <button
                                    type="button"
                                    className={`btn btn-sm ${viewMode === "grid" ? "btn-danger" : "btn-outline-secondary"}`}
                                    onClick={() => setViewMode("grid")}
                                >
                                    <Grid3X3 size={16} />
                                </button>
                                <button
                                    type="button"
                                    className={`btn btn-sm ${viewMode === "list" ? "btn-danger" : "btn-outline-secondary"}`}
                                    onClick={() => setViewMode("list")}
                                >
                                    <List size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Products Section */}
            <section className="py-4">
                <div className="container">
                    <div className={`products-container ${viewMode}`}>
                        {category.products.map((product) => (
                            <div key={product.id} className={`product-card-wrapper ${viewMode}`}>
                                <div className="figma-product-card">
                                    {/* Discount Badge */}
                                    {product.discount && <div className="discount-badge">{product.discount}</div>}

                                    {/* Product Image */}
                                    <div className="product-image-wrapper">
                                        <img
                                            src={product.image || "/category.png&query=tool"}
                                            alt={product.name}
                                            className="product-image"
                                        />
                                    </div>

                                    {/* Product Info */}
                                    <div className="product-content">
                                        <h3 className="product-title">{product.name}</h3>

                                        {/* Rating */}
                                        <div className="product-rating">
                                            <div className="stars">
                                                {[...Array(5)].map((_, i) => (
                                                    <span key={i} className={`star ${i < Math.floor(product.rating) ? "filled" : ""}`}>
                                                        ★
                                                    </span>
                                                ))}
                                            </div>
                                            <span className="review-count">({product.reviews})</span>
                                        </div>

                                        {/* Pricing Row */}
                                        <div className="pricing-row">
                                            <div className="price-section">
                                                <span className="current-price">₹{product.price.toLocaleString()}</span>
                                                {product.originalPrice && (
                                                    <>
                                                        <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
                                                        <span className="save-text">{product.discount}</span>
                                                    </>
                                                )}
                                            </div>
                                            <span className="min-qty">M.Q. ({product.minQty})</span>
                                        </div>

                                        {/* Add to Cart Button */}
                                        <button className="add-to-cart-btn">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Load More Button */}
                    <div className="load-more-section">
                        <button className="load-more-btn">Load More Products</button>
                    </div>
                </div>
            </section>
        </>
    )
}
