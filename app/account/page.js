// "use client"

// import { Edit, Verified } from "lucide-react"
// import { useState } from "react"


// export default function AccountPage() {
//     const [user] = useState({
//         name: "Aarav Mehta",
//         phone: "+91 9876543210",
//         profileImage: "/avatar.png",
//     })

//     const quickActions = [
//         {
//             icon: "fas fa-shopping-bag",
//             title: "Orders",
//             subtitle: "View order history",
//             link: "/orders",
//         },
//         {
//             icon: "fas fa-heart",
//             title: "Wishlist",
//             subtitle: "Saved items",
//             link: "/wishlist",
//         },
//         {
//             icon: "fas fa-gift",
//             title: "Offers",
//             subtitle: "Special deals",
//             link: "/offers",
//         },
//     ]

//     const menuItems = [
//         {
//             icon: "fas fa-map-marker-alt",
//             title: "Saved Address",
//             link: "/account/addresses",
//         },
//         {
//             icon: "fas fa-credit-card",
//             title: "UPI Details",
//             link: "/account/upi",
//         },
//         {
//             icon: "fas fa-share-alt",
//             title: "Refer",
//             link: "/account/refer",
//         },
//         {
//             icon: "fas fa-info-circle",
//             title: "About Us",
//             link: "/about",
//         },
//         {
//             icon: "fas fa-undo",
//             title: "Refund Policy",
//             link: "/refund-policy",
//         },
//         {
//             icon: "fas fa-file-alt",
//             title: "Terms and Conditions",
//             link: "/terms",
//         },
//         {
//             icon: "fas fa-question-circle",
//             title: "Help",
//             link: "/help",
//         },
//     ]

//     const handleLogout = () => {
//         // Add logout logic here
//         console.log("Logging out...")
//     }

//     return (
//         <>


//             {/* Account Header */}
//             <div className="account-header">
//                 <div className="container">
//                     <h1 className="account-title">My Account</h1>
//                 </div>
//             </div>

//             <div className="container my-4">
//                 <div className="row justify-content-center">
//                     <div className="col-lg-8 col-md-10">
//                         {/* Profile Section */}
//                         <div className="profile-section">
//                             <div className="profile-image-container">
//                                 <img src={user.profileImage || "/placeholder.svg"} alt="Profile" className="profile-image" />
//                                 <button className="edit-profile-btn">
//                                     <Edit size={18} />
//                                 </button>
//                             </div>

//                             <div className="profile-info">
//                                 <h2 className="profile-name">
//                                     {user.name}
//                                 </h2>
//                                 <p className="profile-phone">{user.phone}</p>
//                             </div>
//                         </div>

//                         {/* Quick Actions */}
//                         <div className="quick-actions">
//                             {quickActions.map((action, index) => (
//                                 <div key={index} className="action-card">
//                                     <div className="action-icon">
//                                         <i className={action.icon}></i>
//                                     </div>
//                                     <h3 className="action-title">{action.title}</h3>
//                                     <p className="action-subtitle">{action.subtitle}</p>
//                                 </div>
//                             ))}
//                         </div>

//                         {/* Menu Items */}
//                         <div className="menu-section">
//                             {menuItems.map((item, index) => (
//                                 <div key={index} className="menu-item">
//                                     <div className="menu-item-content">
//                                         <div className="menu-icon">
//                                             <i className={item.icon}></i>
//                                         </div>
//                                         <span className="menu-title">{item.title}</span>
//                                     </div>
//                                     <i className="fas fa-chevron-right menu-arrow"></i>
//                                 </div>
//                             ))}
//                         </div>

//                         {/* Logout Button */}
//                         <button className="logout-btn" onClick={handleLogout}>
//                             Logout
//                             <i className="fas fa-sign-out-alt"></i>
//                         </button>
//                     </div>
//                 </div>
//             </div>

//         </>
//     )
// }
"use client"

import {
    Edit,
    ShoppingBag,
    Heart,
    Gift,
    MapPin,
    CreditCard,
    Share2,
    Info,
    RotateCcw,
    FileText,
    HelpCircle,
    ChevronRight,
    LogOut,
} from "lucide-react"

import { useState } from "react"
import Link from "next/link"

export default function AccountPage() {
    const [user] = useState({
        name: "Aarav Mehta",
        phone: "+91 9876543210",
        profileImage: "/avatar1.png",
    })

    const quickActions = [
        {
            icon: ShoppingBag,
            title: "Orders",
            subtitle: "View order history",
            link: "/orders",
        },
        {
            icon: Heart,
            title: "Wishlist",
            subtitle: "Saved items",
            link: "/wishlist",
        },
        {
            icon: Gift,
            title: "Offers",
            subtitle: "Special deals",
            link: "/offers",
        },
    ]

    const menuItems = [
        { icon: MapPin, title: "Saved Address", link: "/account/addresses" },
        { icon: CreditCard, title: "UPI Details", link: "/account/upi" },
        { icon: Share2, title: "Refer", link: "/account/refer" },
        { icon: Info, title: "About Us", link: "/about" },
        { icon: RotateCcw, title: "Refund Policy", link: "/refund-policy" },
        { icon: FileText, title: "Terms and Conditions", link: "/terms" },
        { icon: HelpCircle, title: "Help", link: "/help" },
    ]

    const handleLogout = () => {
        console.log("Logging out...")
    }

    return (
        <>
            {/* Account Header */}
            <div className="account-header">
                <div className="container">
                    <h1 className="account-title">My Account</h1>
                </div>
            </div>

            <div className="container my-4">
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-md-10">
                        {/* Profile Section */}
                        <div className="profile-section">
                            <div className="profile-image-container">
                                <img
                                    src={user.profileImage || "/placeholder.svg"}
                                    alt="Profile"
                                    className="profile-image"
                                />
                                <button className="edit-profile-btn">
                                    <Edit size={18} />
                                </button>
                            </div>

                            <div className="profile-info">
                                <h2 className="profile-name">{user.name}</h2>
                                <p className="profile-phone">{user.phone}</p>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="quick-actions">
                            {quickActions.map((action, index) => {
                                const Icon = action.icon
                                return (
                                    <Link href={action.link} key={index} className="action-card">
                                        <div className="action-icon">
                                            <Icon size={20} />
                                        </div>
                                        <h3 className="action-title">{action.title}</h3>
                                        <p className="action-subtitle">{action.subtitle}</p>
                                    </Link>
                                )
                            })}
                        </div>

                        {/* Menu Items */}
                        <div className="menu-section">
                            {menuItems.map((item, index) => {
                                const Icon = item.icon
                                return (
                                    <Link href={item.link} key={index} className="menu-item">
                                        <div className="menu-item-content">
                                            <div className="menu-icon">
                                                <Icon size={18} />
                                            </div>
                                            <span className="menu-title">{item.title}</span>
                                        </div>
                                        <ChevronRight size={16} className="menu-arrow" />
                                    </Link>
                                )
                            })}
                        </div>

                        {/* Logout Button */}
                        <button className="logout-btn" onClick={handleLogout}>
                            <LogOut size={18} className="me-2" />
                            Logout
                        </button>
                    </div>
                </div>
            </div>
            <style>
                {`
                
                .menu-item{
                    text-decoration:none;
                }
                .menu-section .menu-item .menu-icon{
                    color:var(--primary-color);
                }
                    .quick-actions .action-card{
                         text-decoration: none;
                    }
                    .quick-actions .action-card .action-icon{
                         color: var(--primary-color);
                    }
                `}
            </style>
        </>
    )
}
