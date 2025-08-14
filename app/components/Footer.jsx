"use client"
import {
    Mail,
    Phone,
    MapPin,
    ChevronRight,
    Instagram,
    MessageCircle,
    Facebook,
} from "lucide-react";

export default function Footer() {
    return (
        <footer className="parana-footer" style={{ backgroundColor: "#992929" }}>
            <div className="container text-white py-5">
                <div className="row">
                    {/* About Section */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3">About PARANA TOOLS</h5>
                        <p className="small lh-lg">
                            PARANA TOOLS is the premier mobile industry wholesale supplier
                            and your one-stop destination for all your mobile business needs.
                            We take pride in being a reliable and trusted partner, providing
                            top-quality mobile products and exceptional service to retailers,
                            resellers, and wholesalers in the mobile industry.
                        </p>
                    </div>

                    {/* Contact Information */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3">Contact Information</h5>
                        <div className="d-flex align-items-center mb-2">
                            <Mail size={16} className="me-3" />
                            <span className="small">paranaindla@gmail.com</span>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                            <Phone size={16} className="me-3" />
                            <span className="small">01140234444</span>
                        </div>
                        <div className="d-flex align-items-start">
                            <MapPin size={16} className="me-3 mt-1" />
                            <div className="small">
                                Building 2745, 3rd Floor, Gali No. 23,
                                <br />
                                Beadanpura, Karol Bagh,
                                <br />
                                New Delhi - 110005
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a
                                    href="/"
                                    className="text-white text-decoration-none small"
                                >
                                    <ChevronRight size={14} className="me-2" />
                                    Home
                                </a>
                            </li>
                            <li className="mb-2">
                                <a
                                    href="/products"
                                    className="text-white text-decoration-none small"
                                >
                                    <ChevronRight size={14} className="me-2" />
                                    Products
                                </a>
                            </li>
                            <li className="mb-2">
                                <a
                                    href="/offers"
                                    className="text-white text-decoration-none small"
                                >
                                    <ChevronRight size={14} className="me-2" />
                                    Offers
                                </a>
                            </li>
                            <li className="mb-2">
                                <a
                                    href="/terms"
                                    className="text-white text-decoration-none small"
                                >
                                    <ChevronRight size={14} className="me-2" />
                                    Terms & Conditions
                                </a>
                            </li>
                            <li className="mb-2">
                                <a
                                    href="/refund"
                                    className="text-white text-decoration-none small"
                                >
                                    <ChevronRight size={14} className="me-2" />
                                    Refund Policy
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer */}
                <hr
                    className="my-4"
                    style={{ borderColor: "rgba(255,255,255,0.2)" }}
                />
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <p className="small mb-0">
                            © 2025 PARANA TOOLS. All rights reserved.
                        </p>
                    </div>
                    <div className="col-md-6">
                        <div className="d-flex justify-content-md-end gap-3">
                            <a href="#" className="text-white">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="text-white">
                                <MessageCircle size={18} />
                            </a>
                            <a href="#" className="text-white">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
// import Link from "next/link";
// import { Mail, Phone, MapPin, ChevronRight, Facebook, MessageCircle, Instagram } from "lucide-react";

// export default function Footer() {
//     return (
//         <footer className="bg-brand-primary text-white">
//             {/* Main footer content */}
//             <div className="max-w-screen-xl mx-auto px-6 lg:px-20 py-12">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-16">

//                     {/* About PARANA TOOLS */}
//                     <div className="space-y-6 lg:space-y-8">
//                         <h3 className="text-lg font-semibold text-brand-secondary font-poppins">
//                             About PARANA TOOLS
//                         </h3>
//                         <p className="text-sm leading-relaxed text-white font-poppins">
//                             PARANA TOOLS is the premier mobile industry wholesale supplier and your one-stop destination
//                             for all your mobile business needs. We take pride in being a reliable and trusted partner,
//                             providing top-quality mobile products and exceptional service to retailers, resellers, and
//                             wholesalers in the mobile industry.
//                         </p>
//                     </div>

//                     {/* Contact Information */}
//                     <div className="space-y-6 lg:space-y-8">
//                         <h3 className="text-lg font-semibold text-brand-secondary font-poppins">
//                             Contact Information
//                         </h3>
//                         <div className="space-y-5">
//                             {/* Email */}
//                             <div className="flex items-start space-x-4">
//                                 <Mail className="w-3.5 h-3.5 mt-1 text-gray-300 flex-shrink-0" />
//                                 <span className="text-sm text-white font-poppins">paranainida@gmail.com</span>
//                             </div>

//                             {/* Phone */}
//                             <div className="flex items-start space-x-4">
//                                 <Phone className="w-3.5 h-3.5 mt-1 text-gray-300 flex-shrink-0" />
//                                 <span className="text-sm text-white font-poppins">01140234444</span>
//                             </div>

//                             {/* Address */}
//                             <div className="flex items-start space-x-4">
//                                 <MapPin className="w-3.5 h-3.5 mt-1 text-gray-300 flex-shrink-0" />
//                                 <div className="text-sm text-white font-poppins">
//                                     <div>Building 2745, 3rd Floor, Gali No. 23,</div>
//                                     <div>Beodanpura, Karol Bagh,</div>
//                                     <div>New Delhi – 110005</div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Quick Links */}
//                     <div className="space-y-6 lg:space-y-8">
//                         <h3 className="text-lg font-semibold text-brand-secondary font-poppins">
//                             Quick Links
//                         </h3>
//                         <ul className="space-y-2">
//                             <li>
//                                 <Link href="/" className="flex items-center text-sm text-white hover:text-brand-secondary transition-colors font-poppins">
//                                     <ChevronRight className="w-2 h-3 mr-2 text-gray-300" />
//                                     Home
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link href="/products" className="flex items-center text-sm text-white hover:text-brand-secondary transition-colors font-poppins">
//                                     <ChevronRight className="w-2 h-3 mr-2 text-gray-300" />
//                                     Products
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link href="/offers" className="flex items-center text-sm text-white hover:text-brand-secondary transition-colors font-poppins">
//                                     <ChevronRight className="w-2 h-3 mr-2 text-gray-300" />
//                                     Offers
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link href="/terms" className="flex items-center text-sm text-white hover:text-brand-secondary transition-colors font-poppins">
//                                     <ChevronRight className="w-2 h-3 mr-2 text-gray-300" />
//                                     Terms & Conditions
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link href="/refund" className="flex items-center text-sm text-white hover:text-brand-secondary transition-colors font-poppins">
//                                     <ChevronRight className="w-2 h-3 mr-2 text-gray-300" />
//                                     Refund Policy
//                                 </Link>
//                             </li>
//                         </ul>
//                     </div>
//                 </div>
//             </div>

//             {/* Bottom footer */}
//             <div className="border-t border-red-800">
//                 <div className="max-w-screen-xl mx-auto px-6 lg:px-20 py-4">
//                     <div className="flex flex-col md:flex-row items-center justify-between">
//                         <p className="text-sm text-white mb-4 md:mb-0 font-poppins">
//                             © 2025 PARANA TOOLS. All rights reserved.
//                         </p>

//                         {/* Social Media Icons */}
//                         <div className="flex items-center space-x-4">
//                             <a href="#" className="text-gray-300 hover:text-white transition-colors">
//                                 <Facebook className="w-4 h-4" />
//                             </a>
//                             <a href="#" className="text-gray-300 hover:text-white transition-colors">
//                                 <MessageCircle className="w-4 h-4" />
//                             </a>
//                             <a href="#" className="text-gray-300 hover:text-white transition-colors">
//                                 <Instagram className="w-4 h-4" />
//                             </a>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     );
// }
