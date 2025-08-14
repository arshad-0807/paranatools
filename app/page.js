// "use client"

// import { useState } from "react"
// export default function Home() {
//   const [priceRange, setPriceRange] = useState(50)
//   const [category, setCategory] = useState("ALL")
//   const [sortBy, setSortBy] = useState("featured")
//   const [inStock, setInStock] = useState(false)

//   const trendingProducts = [
//     {
//       id: 1,
//       name: "Professional Screwdriver Set for Mobile Repair",
//       image: "/product1.png",
//       rating: 4.8,
//       reviews: 48,
//       price: 2634,
//       originalPrice: 3099,
//       discount: "15% OFF",
//       minQty: 5,
//     },
//     {
//       id: 2,
//       name: "LCD Screen Separator Machine Professional",
//       image: "/product1.png",
//       rating: 4.2,
//       reviews: 42,
//       price: 13999,
//       originalPrice: 15999,
//       discount: "15% OFF",
//       minQty: 1,
//     },
//     {
//       id: 3,
//       name: "Battery Replacement Tools Kit Complete Set",
//       image: "/product1.png",
//       rating: 4.6,
//       reviews: 49,
//       price: 899,
//       originalPrice: 1299,
//       discount: "10% OFF",
//       minQty: 10,
//     },
//     {
//       id: 4,
//       name: "IC Reballing Station Professional Equipment",
//       image: "/product1.png",
//       rating: 4.1,
//       reviews: 31,
//       price: 25999,
//       originalPrice: 29999,
//       discount: "15% OFF",
//       minQty: 1,
//     },
//   ]

//   const newArrivals = [
//     {
//       id: 5,
//       name: "Digital Microscope for Mobile Repair",
//       image: "/product1.png",
//       rating: 5.0,
//       reviews: 0,
//       price: 8999,
//       minQty: 1,
//       isNew: true,
//     },
//     {
//       id: 6,
//       name: "Advanced Repair Tool Set",
//       image: "/product1.png",
//       rating: 5.0,
//       reviews: 0,
//       price: 3999,
//       minQty: 1,
//       isNew: true,
//     },
//   ]

//   return (
//     <>
//       {/* Hero Section */}
//       <style>
//         {`
// /* Filters Section Styles */
// .form-range {
//   -webkit-appearance: none !important;
//   appearance: none !important;
//   background: transparent !important;
//   cursor: pointer !important;
// }

// .form-range::-webkit-slider-track {
//   background: #e9ecef !important;
//   height: 4px !important;
//   border-radius: 2px !important;
// }

// .form-range::-webkit-slider-thumb {
//   -webkit-appearance: none !important;
//   appearance: none !important;
//   background: #007bff !important;
//   height: 16px !important;
//   width: 16px !important;
//   border-radius: 50% !important;
//   cursor: pointer !important;
//   border: 2px solid white !important;
//   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;
// }

// .form-range::-moz-range-track {
//   background: #e9ecef !important;
//   height: 4px !important;
//   border-radius: 2px !important;
//   border: none !important;
// }

// .form-range::-moz-range-thumb {
//   background: #007bff !important;
//   height: 16px !important;
//   width: 16px !important;
//   border-radius: 50% !important;
//   cursor: pointer !important;
//   border: 2px solid white !important;
//   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;
// }

// .form-range:focus {
//   outline: none !important;
// }

// .form-range:focus::-webkit-slider-thumb {
//   box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25) !important;
// }

// .form-range:focus::-moz-range-thumb {
//   box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25) !important;
// }

// /* Custom checkbox styles */
// .form-check-input:checked {
//   background-color: #007bff !important;
//   border-color: #007bff !important;
// }

// .form-check-input:focus {
//   border-color: #86b7fe !important;
//   outline: 0 !important;
//   box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25) !important;
// }

// /* Select dropdown styles */
// .form-select:focus {
//   border-color: #86b7fe !important;
//   outline: 0 !important;
//   box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25) !important;
// }

// /* Mobile responsive filters */
// @media (max-width: 768px) {
//   .filters-section .row {
//     gap: 0.75rem !important;
//   }

//   .form-select {
//     font-size: 13px !important;
//   }

//   .form-check-label {
//     font-size: 13px !important;
//   }
// }
// `}
//       </style>

//       <section
//         className="hero-section"
//         style={{
//           background: "url(/hero_bg.png)",
//           color: "white",
//           position: "relative",
//           overflow: "hidden",
//           padding: "3rem 0",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//           backgroundSize: "cover",
//         }}
//       >
//         <div className="container py-5">
//           <div className="row align-items-center">
//             <div className="col-md-6">
//               <h1 className="display-4 fw-bold mb-3">
//                 Professional Mobile
//                 <br />
//                 Repair Equipment
//               </h1>
//               <p className="lead mb-4">Get up to 30% off on premium tools and machines</p>
//               <button className="parana-btn parana-btn-primary bg-white text-dark px-4 py-2 fw-bold border-0 rounded">
//                 Shop Now
//               </button>
//             </div>
//             <div className="col-md-6 position-relative">
//               {/* Decorative circles */}
//               <div
//                 className="position-absolute"
//                 style={{
//                   width: "200px",
//                   height: "200px",
//                   backgroundColor: "rgba(255,255,255,0.1)",
//                   borderRadius: "50%",
//                   top: "20%",
//                   right: "20%",
//                 }}
//               ></div>
//               <div
//                 className="position-absolute"
//                 style={{
//                   width: "150px",
//                   height: "150px",
//                   backgroundColor: "rgba(255,255,255,0.1)",
//                   borderRadius: "50%",
//                   bottom: "10%",
//                   right: "40%",
//                 }}
//               ></div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="py-3" style={{ backgroundColor: "#f8f9fa" }}>
//         <div className="container">
//           <div className="row align-items-center g-3">
//             {/* Category Dropdown */}
//             <div className="col-6 col-md-3">
//               <select
//                 className="form-select"
//                 value={category}
//                 onChange={(e) => setCategory(e.target.value)}
//                 style={{
//                   border: "1px solid #dee2e6",
//                   borderRadius: "6px",
//                   fontSize: "14px",
//                   height: "38px",
//                   backgroundColor: "white",
//                 }}
//               >
//                 <option value="ALL">ALL</option>
//                 <option value="TOOLS">Tools</option>
//                 <option value="MACHINES">Machines</option>
//                 <option value="ACCESSORIES">Accessories</option>
//                 <option value="BATTERIES">Batteries</option>
//                 <option value="SPARE_PARTS">Spare Parts</option>
//               </select>
//             </div>

//             {/* Price Range Slider */}
//             <div className="col-12 col-md-4">
//               <div className="d-flex align-items-center gap-3">
//                 <span className="small fw-medium text-nowrap" style={{ color: "#495057", fontSize: "14px" }}>
//                   Price:
//                 </span>
//                 <div className="flex-grow-1 position-relative">
//                   <input
//                     type="range"
//                     className="form-range"
//                     min="0"
//                     max="100"
//                     value={priceRange}
//                     onChange={(e) => setPriceRange(Number(e.target.value))}
//                     style={{
//                       accentColor: "#007bff",
//                       height: "4px",
//                     }}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* In Stock Checkbox */}
//             <div className="col-6 col-md-2">
//               <div className="form-check d-flex align-items-center">
//                 <input
//                   className="form-check-input me-2"
//                   type="checkbox"
//                   id="inStockFilter"
//                   checked={inStock}
//                   onChange={(e) => setInStock(e.target.checked)}
//                   style={{
//                     accentColor: "#007bff",
//                     width: "16px",
//                     height: "16px",
//                   }}
//                 />
//                 <label
//                   className="form-check-label small text-nowrap"
//                   htmlFor="inStockFilter"
//                   style={{ fontSize: "14px", color: "#495057" }}
//                 >
//                   In Stock
//                 </label>
//               </div>
//             </div>

//             {/* Sort Dropdown */}
//             <div className="col-12 col-md-3">
//               <select
//                 className="form-select"
//                 value={sortBy}
//                 onChange={(e) => setSortBy(e.target.value)}
//                 style={{
//                   border: "1px solid #dee2e6",
//                   borderRadius: "6px",
//                   fontSize: "14px",
//                   height: "38px",
//                   backgroundColor: "white",
//                 }}
//               >
//                 <option value="featured">Sort by...</option>
//                 <option value="price-low">Price: Low to High</option>
//                 <option value="price-high">Price: High to Low</option>
//                 <option value="rating">Rating</option>
//                 <option value="newest">Newest First</option>
//                 <option value="popular">Most Popular</option>
//               </select>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Most Trending Products */}
//       <section className="py-5">
//         <div className="container">
//           <h2 className="fw-bold mb-4">Most Trending Products</h2>
//           <div className="row">
//             {trendingProducts.map((product) => (
//               <div key={product.id} className="col-md-3 mb-4">
//                 <div className="parana-card h-100 position-relative">
//                   {product.discount && (
//                     <span className="badge bg-danger position-absolute top-0 start-0 m-2 z-index-1">
//                       {product.discount}
//                     </span>
//                   )}
//                   <img
//                     src={product.image || "/placeholder.svg"}
//                     alt={product.name}
//                     className="card-img-top"
//                     style={{ height: "200px", objectFit: "cover" }}
//                   />
//                   <div className="card-body d-flex flex-column">
//                     <h6 className="card-title small my-3">{product.name}</h6>
//                     <div className="d-flex align-items-baseline mb-2">
//                       <div className="text-warning me-2 fs-5">{"★".repeat(Math.floor(product.rating))}</div>
//                       <span className="small text-muted">({product.reviews})</span>
//                     </div>
//                     <div className="d-flex align-items-center justify-content-between mb-2">
//                       <div>
//                         <span className="fw-bold">₹{product.price.toLocaleString()}</span>
//                         {product.originalPrice && (
//                           <span className="text-muted text-decoration-line-through ms-2 small">
//                             ₹{product.originalPrice.toLocaleString()}
//                           </span>
//                         )}
//                       </div>
//                       <span className="small text-muted">M.Q: {product.minQty}</span>
//                     </div>
//                     <button
//                       className="parana-btn parana-btn-primary w-100 mt-auto"
//                       style={{ backgroundColor: "#992929", border: "none" }}
//                     >
//                       Add to Cart
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* New Arrivals */}
//       <section className="py-5 bg-light">
//         <div className="container">
//           <h2 className="fw-bold mb-4">New Arrivals</h2>
//           <div className="row">
//             {newArrivals.map((product) => (
//               <div key={product.id} className="col-md-3 mb-4">
//                 <div className="parana-card h-100 position-relative">
//                   {product.discount && (
//                     <span className="badge bg-danger position-absolute top-0 start-0 m-2 z-index-1">
//                       {product.discount}
//                     </span>
//                   )}
//                   <img
//                     src={product.image || "/placeholder.svg"}
//                     alt={product.name}
//                     className="card-img-top"
//                     style={{ height: "200px", objectFit: "cover" }}
//                   />
//                   <div className="card-body d-flex flex-column">
//                     <h6 className="card-title small my-3">{product.name}</h6>
//                     <div className="d-flex align-items-baseline mb-2">
//                       <div className="text-warning me-2 fs-5">{"★".repeat(Math.floor(product.rating))}</div>
//                       <span className="small text-muted">({product.reviews})</span>
//                     </div>
//                     <div className="d-flex align-items-center justify-content-between mb-2">
//                       <div>
//                         <span className="fw-bold">₹{product.price.toLocaleString()}</span>
//                         {product.originalPrice && (
//                           <span className="text-muted text-decoration-line-through ms-2 small">
//                             ₹{product.originalPrice.toLocaleString()}
//                           </span>
//                         )}
//                       </div>
//                       <span className="small text-muted">M.Q: {product.minQty}</span>
//                     </div>
//                     <button
//                       className="parana-btn parana-btn-primary w-100 mt-auto"
//                       style={{ backgroundColor: "#992929", border: "none" }}
//                     >
//                       Add to Cart
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//     </>
//   )
// }
"use client"

import { useState, useEffect } from "react"
import { toast } from "sonner"
import { homeAPI } from "../lib/api/home"
import Link from "next/link"
import { useCart } from "./context/CartContext"
export default function Home() {
  const [priceRange, setPriceRange] = useState(50)
  const [category, setCategory] = useState("ALL")
  const [sortBy, setSortBy] = useState("featured")
  const [inStock, setInStock] = useState(false)
  const [addingProducts, setAddingProducts] = useState(new Set())
  const { addToCart } = useCart()
  // API data states
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  // Fetch home screen data
  useEffect(() => {
    fetchHomeData()
  }, [])

  const fetchHomeData = async () => {
    try {
      setLoading(true)
      const response = await homeAPI.getHomeScreenData(page)

      if (response.success) {
        const transformedProducts = homeAPI.transformProductData(response.data.random_product.data)
        setProducts(transformedProducts)
      } else {
        toast.error(response.message || "Failed to load products")
      }
    } catch (error) {
      toast.error("Failed to load products")
      console.error("Error fetching home data:", error)
    } finally {
      setLoading(false)
    }
  }
  const handleAddToCart = async (productId) => {
    // Prevent multiple clicks on the same product
    if (addingProducts.has(productId)) {
      return
    }

    // Add product to loading set
    setAddingProducts((prev) => new Set(prev).add(productId))

    try {
      const success = await addToCart(productId, 1)
      if (success) {
        // Cart context handles the success message
      }
    } finally {
      // Remove product from loading set
      setAddingProducts((prev) => {
        const newSet = new Set(prev)
        newSet.delete(productId)
        return newSet
      })
    }
  }

  // Split products for different sections
  const trendingProducts = products.slice(0, 4)
  const newArrivals = products.slice(4, 6)

  return (
    <>


      {/* Hero Section */}
      <section
        className="hero-section"
        style={{ background: 'url(/hero_bg.png)', backgroundRepeat: 'no-repeat', backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="container-fluid py-5">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-4 fw-bold mb-3 text-white">
                Professional Mobile
                <br />
                Repair Equipment
              </h1>
              <p className="lead mb-4 text-white">Get up to 30% off on premium tools and machines</p>
              <button className="btn btn-light fw-bold px-4 py-2 rounded">Shop Now</button>
            </div>
            <div className="col-md-6 position-relative">
              {/* Decorative circles */}
              <div
                className="position-absolute"
                style={{
                  width: "200px",
                  height: "200px",
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderRadius: "50%",
                  top: "20%",
                  right: "20%",
                }}
              ></div>
              <div
                className="position-absolute"
                style={{
                  width: "150px",
                  height: "150px",
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderRadius: "50%",
                  bottom: "10%",
                  right: "40%",
                }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-3" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <div className="row align-items-center g-3">
            {/* Category Dropdown */}
            <div className="col-6 col-md-3">
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  border: "1px solid #dee2e6",
                  borderRadius: "6px",
                  fontSize: "14px",
                  height: "38px",
                  backgroundColor: "white",
                }}
              >
                <option value="ALL">ALL</option>
                <option value="TOOLS">Tools</option>
                <option value="MACHINES">Machines</option>
                <option value="ACCESSORIES">Accessories</option>
                <option value="BATTERIES">Batteries</option>
                <option value="SPARE_PARTS">Spare Parts</option>
              </select>
            </div>

            {/* Price Range Slider */}
            <div className="col-12 col-md-4">
              <div className="d-flex align-items-center gap-3">
                <span className="small fw-medium text-nowrap" style={{ color: "#495057", fontSize: "14px" }}>
                  Price:
                </span>
                <div className="flex-grow-1 position-relative">
                  <input
                    type="range"
                    className="form-range"
                    min="0"
                    max="100"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    style={{
                      accentColor: "#007bff",
                      height: "4px",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* In Stock Checkbox */}
            <div className="col-6 col-md-2">
              <div className="form-check d-flex align-items-center">
                <input
                  className="form-check-input me-2"
                  type="checkbox"
                  id="inStockFilter"
                  checked={inStock}
                  onChange={(e) => setInStock(e.target.checked)}
                  style={{
                    accentColor: "#007bff",
                    width: "16px",
                    height: "16px",
                  }}
                />
                <label
                  className="form-check-label small text-nowrap"
                  htmlFor="inStockFilter"
                  style={{ fontSize: "14px", color: "#495057" }}
                >
                  In Stock
                </label>
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="col-12 col-md-3">
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  border: "1px solid #dee2e6",
                  borderRadius: "6px",
                  fontSize: "14px",
                  height: "38px",
                  backgroundColor: "white",
                }}
              >
                <option value="featured">Sort by...</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="newest">Newest First</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Most Trending Products */}
      <section className="py-5">
        <div className="container">
          {/* <h2 className="fw-bold mb-4" style={{ fontSize: "28px", color: "#333" }}>
            Most Trending Products
          </h2> */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold" style={{ fontSize: "28px", color: "#333" }}>
              New Arrivals
            </h2>
            <Link href="/products" className="view-all-btn">
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading products...</p>
            </div>
          ) : (
            <div className="row g-4">
              {trendingProducts.map((product) => (
                <div key={product.id} className="col-md-3 mb-4">
                  <div className="parana-card h-100 position-relative">
                    {/* Discount Badge */}
                    {product.discount && (
                      <span className="badge bg-danger position-absolute top-0 start-0 m-2 z-index-1">
                        {product.discount}
                      </span>
                    )}

                    {/* Product Image */}
                    <Link href={`product/${product?.id}`}>
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="img-fluid rounded"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                      />
                    </Link>

                    {/* Product Info */}
                    <div className="card-body d-flex flex-column">
                      {/* Title */}
                      <Link href={`product/${product?.id}`} className="text-decoration-none" style={{ color: "var(--gray-900)" }}>
                        <h6 className="card-title small my-3">{product.name}</h6>
                      </Link>

                      {/* Ratings */}
                      <div className="d-flex align-items-baseline mb-2">
                        <div className="text-warning me-2 fs-5">
                          {"★".repeat(Math.floor(product.rating))}
                        </div>
                        <span className="small text-muted">({product.reviews})</span>
                      </div>

                      {/* Price + Min Qty */}
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <div>
                          <span className="fw-bold">
                            ₹{product.price.toLocaleString()}
                          </span>
                          {product.originalPrice && (
                            <span className="text-muted text-decoration-line-through ms-2 small">
                              ₹{product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        <span className="small text-muted">M.Q: {product.minQty}</span>
                      </div>

                      {/* Add to Cart */}
                      <button
                        className="parana-btn parana-btn-primary w-100 mt-auto"
                        style={{ backgroundColor: "#992929", border: "none" }}
                        onClick={() => handleAddToCart(product.id)}
                        disabled={addingProducts.has(product.id)}
                      >
                        {addingProducts.has(product.id) ? "Adding..." : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <h2 className="fw-bold mb-4" style={{ fontSize: "28px", color: "#333" }}>
            New Arrivals
          </h2>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {newArrivals.map((product) => (
                <div key={product.id} className="col-lg-6 col-md-12">
                  <div className="parana-card h-100 position-relative p-3 d-flex">
                    {/* New Badge */}
                    <span className="badge bg-success position-absolute top-0 start-0 m-2 z-index-1">
                      New
                    </span>

                    {/* Image */}
                    <div style={{ flex: "0 0 180px" }} className="me-3">
                      <Link href={`product/${product?.id}`}>
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="img-fluid rounded"
                          style={{ height: "180px", objectFit: "cover", width: "100%" }}
                        />
                      </Link>
                    </div>

                    {/* Info */}
                    <div className="d-flex flex-column flex-grow-1">
                      {/* Title */}
                      <Link href={`product/${product?.id}`} className="text-decoration-none" style={{ color: "var(--gray-900)" }}>
                        <h6 className="card-title small mb-2">{product.name}</h6>
                      </Link>

                      {/* Rating */}
                      <div className="d-flex align-items-center mb-2">
                        <div className="text-warning me-2 fs-6">
                          {"★".repeat(Math.floor(product.rating))}
                        </div>
                        <span className="small text-muted">({product.reviews})</span>
                      </div>

                      {/* Pricing */}
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div>
                          <span className="fw-bold">₹{product.price.toLocaleString()}</span>
                          {product.originalPrice && (
                            <span className="text-muted text-decoration-line-through ms-2 small">
                              ₹{product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        <span className="small text-muted">M.Q: {product.minQty}</span>
                      </div>

                      {/* Add to Cart Button */}
                      <button
                        className="parana-btn parana-btn-primary mt-auto"
                        style={{ backgroundColor: "#992929", border: "none" }}
                        onClick={() => handleAddToCart(product.id)}
                        disabled={addingProducts.has(product.id)}
                      >
                        {addingProducts.has(product.id) ? "Adding..." : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>
      <style>
        {`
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
  `}
      </style>
    </>
  )
}
