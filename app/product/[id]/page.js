// "use client"

// import { useState, useEffect } from "react"
// import { useParams, useRouter } from "next/navigation"
// import Slider from "react-slick"
// import { toast } from "sonner"
// import { getProductDetails } from "../../../lib/api/product"


// // Import Slick CSS
// import "slick-carousel/slick/slick.css"
// import "slick-carousel/slick/slick-theme.css"
// import { Heart } from "lucide-react"

// export default function ProductDetail() {
//     const params = useParams()
//     const router = useRouter()
//     const [product, setProduct] = useState(null)
//     const [loading, setLoading] = useState(true)
//     const [quantity, setQuantity] = useState(1)

//     useEffect(() => {
//         if (params.id) {
//             fetchProductDetails()
//         }
//     }, [params.id])

//     const fetchProductDetails = async () => {
//         try {
//             setLoading(true)
//             const result = await getProductDetails(params.id)

//             if (result.success) {
//                 setProduct(result.data)
//             } else {
//                 toast.error(result.error)
//                 router.push("/")
//             }
//         } catch (error) {
//             toast.error("Failed to load product details")
//             router.push("/")
//         } finally {
//             setLoading(false)
//         }
//     }

//     const calculateDiscount = (regular, offer) => {
//         const discount = ((regular - offer) / regular) * 100
//         return Math.round(discount)
//     }

//     const addToCart = () => {
//         // Add to cart logic here
//         toast.success("Product added to cart!")
//     }

//     const addToWishlist = () => {
//         // Add to wishlist logic here
//         toast.success("Product added to wishlist!")
//     }

//     if (loading) {
//         return (
//             <>

//                 <div className="container my-5">
//                     <div className="row">
//                         <div className="col-12 text-center">
//                             <div className="spinner-border text-danger" role="status">
//                                 <span className="visually-hidden">Loading...</span>
//                             </div>
//                             <p className="mt-3">Loading product details...</p>
//                         </div>
//                     </div>
//                 </div>

//             </>
//         )
//     }

//     if (!product) {
//         return (
//             <>

//                 <div className="container my-5">
//                     <div className="row">
//                         <div className="col-12 text-center">
//                             <h2>Product not found</h2>
//                             <button className="btn btn-primary mt-3" onClick={() => router.push("/")}>
//                                 Go Back Home
//                             </button>
//                         </div>
//                     </div>
//                 </div>

//             </>
//         )
//     }

//     const sliderSettings = {
//         dots: true,
//         infinite: true,
//         speed: 500,
//         slidesToShow: 1,
//         slidesToScroll: 1,
//         autoplay: true,
//         autoplaySpeed: 3000,
//         arrows: true,
//     }

//     const discount = calculateDiscount(Number.parseFloat(product.regular_price), Number.parseFloat(product.offer_price))

//     return (
//         <>

//             <div className="product-detail">
//                 <div className="container">
//                     <div className="row">
//                         {/* Product Images */}
//                         <div className="col-lg-6 col-md-6 mb-4">
//                             <div className="product-image-slider">
//                                 <Slider {...sliderSettings}>
//                                     {product.all_image.map((image, index) => (
//                                         <div key={index}>
//                                             <img
//                                                 src={`${product.base_url}/${image}`}
//                                                 alt={`${product.title} - Image ${index + 1}`}
//                                                 className="product-main-image"
//                                             />
//                                         </div>
//                                     ))}
//                                 </Slider>
//                             </div>
//                         </div>

//                         {/* Product Info */}
//                         <div className="col-lg-6 col-md-6">
//                             <div className="product-info">
//                                 <h1 className="product-title">{product.title}</h1>

//                                 <div className="product-prices">
//                                     <span className="current-price">₹{product.offer_price}</span>
//                                     {product.regular_price !== product.offer_price && (
//                                         <>
//                                             <span className="original-price">₹{product.regular_price}</span>
//                                             <span className="discount-badge">{discount}% OFF</span>
//                                         </>
//                                     )}
//                                 </div>

//                                 <div className="product-meta">
//                                     <div className="meta-item">
//                                         <span className="meta-label">Stock:</span>
//                                         <span className="stock-badge">{product.stock}</span>
//                                     </div>
//                                     <div className="meta-item">
//                                         <span className="meta-label">Weight:</span>
//                                         <span className="meta-value">{product.weight}g</span>
//                                     </div>
//                                     <div className="meta-item">
//                                         <span className="meta-label">Shipping:</span>
//                                         <span className="meta-value">₹{product.shipping_charge}</span>
//                                     </div>
//                                     {product.rating > 0 && (
//                                         <div className="meta-item">
//                                             <span className="meta-label">Rating:</span>
//                                             <span className="meta-value">{product.rating}/5 ⭐</span>
//                                         </div>
//                                     )}
//                                 </div>

//                                 <div className="quantity-selector mb-3">
//                                     <label className="form-label fw-bold">Quantity:</label>
//                                     <div className="d-flex align-items-center">
//                                         <button
//                                             className="btn btn-outline-secondary"
//                                             onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                                         >
//                                             -
//                                         </button>
//                                         <span className="mx-3 fw-bold">{quantity}</span>
//                                         <button className="btn btn-outline-secondary" onClick={() => setQuantity(quantity + 1)}>
//                                             +
//                                         </button>
//                                     </div>
//                                 </div>

//                                 <div className="product-actions">
//                                     <button className="btn-primary" onClick={addToCart} disabled={product.stock === "out of stock"}>
//                                         <i className="fas fa-shopping-cart me-2"></i>
//                                         Add to Cart
//                                     </button>
//                                     {/* <button className="btn-primary btn-sm btn" onClick={addToWishlist}> */}
//                                     <Heart className="" />
//                                     {/* </button> */}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Product Description */}
//                     <div className="row mt-5">
//                         <div className="col-12">
//                             <div className="product-description">
//                                 <h2 className="description-title">Product Description</h2>
//                                 <div
//                                     className="description-content"
//                                     dangerouslySetInnerHTML={{ __html: product.product_description }}
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }
// "use client"

// import { useState, useEffect } from "react"
// import { useParams, useRouter } from "next/navigation"
// import Slider from "react-slick"
// import { toast } from "sonner"
// import { getProductDetails } from "../../../lib/api/product"

// // Import Slick CSS
// import "slick-carousel/slick/slick.css"
// import "slick-carousel/slick/slick-theme.css"

// export default function ProductDetail() {
//     const params = useParams()
//     const router = useRouter()
//     const [product, setProduct] = useState(null)
//     const [loading, setLoading] = useState(true)
//     const [quantity, setQuantity] = useState(1)

//     useEffect(() => {
//         if (params.id) {
//             fetchProductDetails()
//         }
//     }, [params.id])

//     const fetchProductDetails = async () => {
//         try {
//             setLoading(true)
//             const result = await getProductDetails(params.id)

//             if (result.success) {
//                 setProduct(result.data)
//             } else {
//                 toast.error(result.error)
//                 router.push("/")
//             }
//         } catch (error) {
//             toast.error("Failed to load product details")
//             router.push("/")
//         } finally {
//             setLoading(false)
//         }
//     }

//     const calculateDiscount = (regular, offer) => {
//         const discount = ((regular - offer) / regular) * 100
//         return Math.round(discount)
//     }

//     const addToCart = () => {
//         // Add to cart logic here
//         toast.success("Product added to cart!")
//     }

//     const addToWishlist = () => {
//         // Add to wishlist logic here
//         toast.success("Product added to wishlist!")
//     }

//     if (loading) {
//         return (
//             <>

//                 <div className="container my-5">
//                     <div className="row">
//                         <div className="col-12 text-center">
//                             <div className="spinner-border text-danger" role="status">
//                                 <span className="visually-hidden">Loading...</span>
//                             </div>
//                             <p className="mt-3">Loading product details...</p>
//                         </div>
//                     </div>
//                 </div>

//             </>
//         )
//     }

//     if (!product) {
//         return (
//             <>

//                 <div className="container my-5">
//                     <div className="row">
//                         <div className="col-12 text-center">
//                             <h2>Product not found</h2>
//                             <button className="btn btn-primary mt-3" onClick={() => router.push("/")}>
//                                 Go Back Home
//                             </button>
//                         </div>
//                     </div>
//                 </div>

//             </>
//         )
//     }

//     const sliderSettings = {
//         dots: true,
//         infinite: true,
//         speed: 500,
//         slidesToShow: 1,
//         slidesToScroll: 1,
//         autoplay: true,
//         autoplaySpeed: 3000,
//         arrows: true,
//     }

//     const discount = calculateDiscount(Number.parseFloat(product.regular_price), Number.parseFloat(product.offer_price))

//     return (
//         <>

//             <div className="product-detail">
//                 <div className="container">
//                     <div className="row">
//                         {/* Product Images */}
//                         <div className="col-lg-6 col-md-6 mb-4">
//                             <div className="product-image-slider">
//                                 <Slider {...sliderSettings}>
//                                     {product.all_image.map((image, index) => (
//                                         <div key={index}>
//                                             <img
//                                                 src={`${product.base_url}/${image}`}
//                                                 alt={`${product.title} - Image ${index + 1}`}
//                                                 className="product-main-image"
//                                             />
//                                         </div>
//                                     ))}
//                                 </Slider>
//                             </div>
//                         </div>

//                         {/* Product Info */}
//                         <div className="col-lg-6 col-md-6">
//                             <div className="product-info">
//                                 <h1 className="product-title">{product.title}</h1>

//                                 <div className="product-prices">
//                                     <span className="current-price">₹{product.offer_price}</span>
//                                     {product.regular_price !== product.offer_price && (
//                                         <>
//                                             <span className="original-price">₹{product.regular_price}</span>
//                                             <span className="discount-badge">{discount}% OFF</span>
//                                         </>
//                                     )}
//                                 </div>

//                                 <div className="product-meta">
//                                     <div className="meta-item">
//                                         <span className="meta-label">Stock:</span>
//                                         <span className="stock-badge">{product.stock}</span>
//                                     </div>
//                                     <div className="meta-item">
//                                         <span className="meta-label">Weight:</span>
//                                         <span className="meta-value">{product.weight}g</span>
//                                     </div>
//                                     <div className="meta-item">
//                                         <span className="meta-label">Shipping:</span>
//                                         <span className="meta-value">₹{product.shipping_charge}</span>
//                                     </div>
//                                     {product.rating > 0 && (
//                                         <div className="meta-item">
//                                             <span className="meta-label">Rating:</span>
//                                             <span className="meta-value">{product.rating}/5 ⭐</span>
//                                         </div>
//                                     )}
//                                 </div>

//                                 <div className="purchase-section">
//                                     <div className="quantity-cart-wrapper">
//                                         <div className="quantity-selector">
//                                             <label className="quantity-label">Quantity:</label>
//                                             <div className="quantity-controls">
//                                                 <button
//                                                     className="quantity-btn quantity-decrease"
//                                                     onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                                                     disabled={quantity <= 1}
//                                                 >
//                                                     <i className="fas fa-minus"></i>
//                                                 </button>
//                                                 <span className="quantity-display">{quantity}</span>
//                                                 <button className="quantity-btn quantity-increase" onClick={() => setQuantity(quantity + 1)}>
//                                                     <i className="fas fa-plus"></i>
//                                                 </button>
//                                             </div>
//                                         </div>

//                                         <button className="add-to-cart-btn" onClick={addToCart} disabled={product.stock === "out of stock"}>
//                                             <i className="fas fa-shopping-cart me-2"></i>
//                                             Add to Cart
//                                         </button>
//                                     </div>

//                                     <button className="wishlist-btn" onClick={addToWishlist}>
//                                         <i className="fas fa-heart me-2"></i>
//                                         Add to Wishlist
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Product Description */}
//                     <div className="row mt-5">
//                         <div className="col-12">
//                             <div className="product-description">
//                                 <h2 className="description-title">Product Description</h2>
//                                 <div
//                                     className="description-content"
//                                     dangerouslySetInnerHTML={{ __html: product.product_description }}
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//         </>
//     )
// }
"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Slider from "react-slick"
import { toast } from "sonner"
import { getProductDetails } from "../../../lib/api/product"

import { Minus, Plus, ShoppingCart, Heart, Star, Truck, Package, Weight } from "lucide-react"

// Import Slick CSS
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

export default function ProductDetail() {
    const params = useParams()
    const router = useRouter()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [quantity, setQuantity] = useState(1)

    useEffect(() => {
        if (params.id) {
            fetchProductDetails()
        }
    }, [params.id])

    const fetchProductDetails = async () => {
        try {
            setLoading(true)
            const result = await getProductDetails(params.id)

            if (result.success) {
                setProduct(result.data)
            } else {
                toast.error(result.error)
                router.push("/")
            }
        } catch (error) {
            toast.error("Failed to load product details")
            router.push("/")
        } finally {
            setLoading(false)
        }
    }

    const calculateDiscount = (regular, offer) => {
        const discount = ((regular - offer) / regular) * 100
        return Math.round(discount)
    }

    const addToCart = () => {
        // Add to cart logic here
        toast.success("Product added to cart!")
    }

    const addToWishlist = () => {
        // Add to wishlist logic here
        toast.success("Product added to wishlist!")
    }

    if (loading) {
        return (
            <>

                <div className="container my-5">
                    <div className="row">
                        <div className="col-12 text-center">
                            <div className="spinner-border text-danger" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p className="mt-3">Loading product details...</p>
                        </div>
                    </div>
                </div>

            </>
        )
    }

    if (!product) {
        return (
            <>

                <div className="container my-5">
                    <div className="row">
                        <div className="col-12 text-center">
                            <h2>Product not found</h2>
                            <button className="btn btn-primary mt-3" onClick={() => router.push("/")}>
                                Go Back Home
                            </button>
                        </div>
                    </div>
                </div>

            </>
        )
    }

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        arrows: true,
        dotsClass: "slick-dots custom-dots",
    }

    const discount = calculateDiscount(Number.parseFloat(product.regular_price), Number.parseFloat(product.offer_price))

    return (
        <>

            <div className="product-detail">
                <div className="container">
                    <div className="row">
                        {/* Product Images */}
                        <div className="col-lg-6 col-md-6 mb-4">
                            <div className="product-image-slider">
                                <Slider {...sliderSettings}>
                                    {product.all_image.map((image, index) => (
                                        <div key={index}>
                                            <img
                                                src={`${product.base_url}/${image}`}
                                                alt={`${product.title} - Image ${index + 1}`}
                                                className="product-main-image"
                                            />
                                        </div>
                                    ))}
                                </Slider>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="col-lg-6 col-md-6">
                            <div className="product-info">
                                <h1 className="product-title">{product.title}</h1>

                                <div className="product-prices">
                                    <span className="current-price">₹{product.offer_price}</span>
                                    {product.regular_price !== product.offer_price && (
                                        <>
                                            <span className="original-price">₹{product.regular_price}</span>
                                            <span className="discount-badge">{discount}% OFF</span>
                                        </>
                                    )}
                                </div>

                                <div className="product-meta">
                                    <div className="meta-item">
                                        <Package size={16} />
                                        <span className="meta-label">Stock:</span>
                                        <span className="stock-badge">{product.stock}</span>
                                    </div>
                                    <div className="meta-item">
                                        <Weight size={16} />
                                        <span className="meta-label">Weight:</span>
                                        <span className="meta-value">{product.weight}g</span>
                                    </div>
                                    <div className="meta-item">
                                        <Truck size={16} />
                                        <span className="meta-label">Shipping:</span>
                                        <span className="meta-value">₹{product.shipping_charge}</span>
                                    </div>
                                    {product.rating > 0 && (
                                        <div className="meta-item">
                                            <Star size={16} />
                                            <span className="meta-label">Rating:</span>
                                            <span className="meta-value">{product.rating}/5</span>
                                        </div>
                                    )}
                                </div>

                                <div className="purchase-section">
                                    <div className="quantity-cart-wrapper">
                                        <div className="quantity-selector">
                                            <label className="quantity-label">Quantity:</label>
                                            <div className="quantity-controls">
                                                <button
                                                    className="quantity-btn"
                                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                    disabled={quantity <= 1}
                                                >
                                                    <Minus size={16} />
                                                </button>
                                                <span className="quantity-display">{quantity}</span>
                                                <button className="quantity-btn" onClick={() => setQuantity(quantity + 1)}>
                                                    <Plus size={16} />
                                                </button>
                                            </div>
                                        </div>

                                        <button className="add-to-cart-btn" onClick={addToCart} disabled={product.stock === "out of stock"}>
                                            <ShoppingCart size={18} />
                                            Add to Cart
                                        </button>
                                    </div>

                                    <button className="wishlist-btn" onClick={addToWishlist}>
                                        <Heart size={18} />
                                        Add to Wishlist
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Description */}
                    <div className="row mt-5">
                        <div className="col-12">
                            <div className="product-description">
                                <h2 className="description-title">Product Description</h2>
                                <div
                                    className="description-content"
                                    dangerouslySetInnerHTML={{ __html: product.product_description }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
