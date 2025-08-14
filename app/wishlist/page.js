import Link from "next/link"
import { ArrowLeft, Heart, MessageCircle, Share2, Grid3X3, List } from "lucide-react"

export default function WishlistPage() {
    const wishlistItems = [
        {
            id: 1,
            name: "Professional Drill Machine HD-2000",
            image: "/category.png",
            rating: 4.0,
            reviews: 24,
            currentPrice: 2499,
            originalPrice: 2999,
            savings: 17,
            moq: 1,
            badge: "New",
            badgeColor: "green",
        },
        {
            id: 2,
            name: "Angle Grinder AG-1200W",
            image: "/category.png",
            rating: 4.8,
            reviews: 156,
            currentPrice: 1899,
            originalPrice: 2299,
            savings: 17,
            moq: 1,
            badge: "Popular",
            badgeColor: "red",
        },
        {
            id: 3,
            name: "Circular Saw CS-1400",
            image: "/category.png",
            rating: 4.2,
            reviews: 89,
            currentPrice: 3299,
            originalPrice: 3999,
            savings: 18,
            moq: 1,
            badge: null,
        },
        {
            id: 4,
            name: "Impact Wrench IW-800",
            image: "/category.png",
            rating: 4.9,
            reviews: 203,
            currentPrice: 4599,
            originalPrice: 5499,
            savings: 15,
            moq: 1,
            badge: "Best Seller",
            badgeColor: "blue",
        },
    ]

    return (
        <>
            {/* Wishlist Header */}
            <div className="wishlist-header">
                <div className="container">
                    <h1 className="wishlist-title">My Wishlist</h1>
                </div>
            </div>

            <div className="container">
                {/* Back Button */}
                <div className="back-button-container">
                    <Link href="/account" className="back-btn">
                        <ArrowLeft size={20} />
                        Back
                    </Link>
                </div>

                {/* Wishlist Controls */}
                <div className="wishlist-controls">
                    <div className="wishlist-info">
                        <h2 className="wishlist-heading">My Wishlist</h2>
                        <p className="items-count">12 items saved for later</p>
                    </div>
                    <div className="controls-right">
                        <select className="sort-dropdown">
                            <option>Sort by Price</option>
                            <option>Sort by Rating</option>
                            <option>Sort by Name</option>
                        </select>
                        <div className="view-toggle">
                            <button className="view-btn active">
                                <Grid3X3 size={18} />
                            </button>
                            <button className="view-btn">
                                <List size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Wishlist Products */}
                <div className="wishlist-products">
                    {wishlistItems.map((product) => (
                        <div key={product.id} className="figma-product-card">
                            {/* Product Badge */}
                            {product.badge && <div className={`product-badge ${product.badgeColor}`}>{product.badge}</div>}

                            {/* Product Actions */}
                            <div className="product-actions">
                                <button className="action-btn wishlist-btn active">
                                    <Heart size={16} fill="currentColor" />
                                </button>
                                <button className="action-btn whatsapp-btn">
                                    <MessageCircle size={16} />
                                </button>
                                <button className="action-btn share-btn">
                                    <Share2 size={16} />
                                </button>
                            </div>

                            {/* Product Image */}
                            <div className="product-image-container">
                                <img src={product.image || "/placeholder.svg"} alt={product.name} className="product-image" />
                            </div>

                            {/* Product Info */}
                            <div className="product-info">
                                <h3 className="product-name">{product.name}</h3>

                                {/* Rating */}
                                <div className="product-rating">
                                    <div className="stars">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={`star ${i < Math.floor(product.rating) ? "filled" : ""}`}>
                                                ★
                                            </span>
                                        ))}
                                        <span className="rating-value">{product.rating}</span>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="product-price">
                                    <span className="current-price">₹{product.currentPrice.toLocaleString()}</span>
                                    <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
                                </div>

                                {/* Savings */}
                                <div className="savings">Save {product.savings}%</div>

                                {/* MOQ and Add to Cart */}
                                <div className="product-footer">
                                    <span className="moq">M.Q. ({product.moq})</span>
                                    <button className="add-to-cart-btn">Add to Cart</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More */}
                <div className="load-more-section">
                    <button className="load-more-btn">Load More Products</button>
                </div>
            </div>
        </>
    )
}
