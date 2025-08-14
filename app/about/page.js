import { ChartLine, DollarSign, Headphones, ShieldAlert, ShieldHalf, ShieldHalfIcon, ShoppingBag, Truck } from 'lucide-react'
import React from 'react'

const page = () => {
    return (
        <>
            <div>
                <div className="upi-header">
                    <div className="container">
                        <h1 className="upi-title">ABOUT US</h1>
                    </div>
                </div>
                <section className="mission-section">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <p className="welcome-text">
                                    Welcome to <span className="brand-name">PARANA TOOLS</span>, your premier mobile industry wholesale
                                    supplier. We pride ourselves on being a trusted partner to retailers, resellers, and wholesalers across
                                    the industry, providing exceptional products and services that drive business success.
                                </p>

                                <div className="mission-content">
                                    <h2 className="mission-title">Our Mission</h2>
                                    <p className="mission-text">
                                        Our mission is to provide a diverse range of high-quality mobile products at competitive wholesale
                                        prices, empowering our partners to thrive in today dynamic marketplace while maintaining the highest
                                        standards of service and reliability.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="py-5">
                    <div className="container">
                        <h2 className="why-choose-title text-center mb-5">Why Choose Us?</h2>
                        <div className="row g-4">
                            <div className="col-lg-6 col-md-12">
                                <div className="why-choose-item">
                                    <div className="why-choose-icon">
                                        <ShoppingBag size={24} className='text-white' />
                                    </div>
                                    <div className="why-choose-content">
                                        <h4 className="why-choose-item-title">Extensive Product Catalog:</h4>
                                        <p className="why-choose-description">
                                            Comprehensive range of mobile accessories and tools to meet all your business needs.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12">
                                <div className="why-choose-item">
                                    <div className="why-choose-icon">
                                        <DollarSign size={24} className='text-white' />
                                    </div>
                                    <div className="why-choose-content">
                                        <h4 className="why-choose-item-title">Competitive Wholesale Pricing:</h4>
                                        <p className="why-choose-description">
                                            Best-in-market pricing structures that maximize your profit margins.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12">
                                <div className="why-choose-item">
                                    <div className="why-choose-icon">
                                        <ShieldHalfIcon size={24} className='text-white' />
                                    </div>
                                    <div className="why-choose-content">
                                        <h4 className="why-choose-item-title">Quality Assurance:</h4>
                                        <p className="why-choose-description">
                                            Rigorous quality control processes ensure every product meets our high standards.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12">
                                <div className="why-choose-item">
                                    <div className="why-choose-icon">
                                        <Truck size={24} className='text-white' />
                                    </div>
                                    <div className="why-choose-content">
                                        <h4 className="why-choose-item-title">Reliable Shipping & Logistics:</h4>
                                        <p className="why-choose-description">
                                            Fast, secure delivery systems that keep your inventory flowing smoothly.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12">
                                <div className="why-choose-item">
                                    <div className="why-choose-icon">
                                        <Headphones size={24} className='text-white' />
                                    </div>
                                    <div className="why-choose-content">
                                        <h4 className="why-choose-item-title">Dedicated Customer Support:</h4>
                                        <p className="why-choose-description">
                                            24/7 support team ready to assist with orders, inquiries, and technical guidance.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12">
                                <div className="why-choose-item">
                                    <div className="why-choose-icon">
                                        <ChartLine size={24} className='text-white' />
                                    </div>
                                    <div className="why-choose-content">
                                        <h4 className="why-choose-item-title">Stay Updated with Trends:</h4>
                                        <p className="why-choose-description">
                                            Access to latest market trends and emerging products to keep you ahead.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="about-sections">
                    {/* Community and Networking Section */}
                    <section className="community-section">
                        <div className="container">
                            <h2 className="community-title">Community and Networking</h2>
                            <p className="community-text">
                                We believe in building strong communities within the mobile industry. Through active participation in trade
                                events, industry networking, and collaborative partnerships, we foster connections that drive mutual growth
                                and innovation across our entire network.
                            </p>
                        </div>
                    </section>

                    {/* Our Vision Section */}
                    <section className="vision-section">
                        <div className="container">
                            <h2 className="vision-title">Our Vision</h2>
                            <p className="vision-text">
                                To be the leading wholesale supplier in the mobile industry through continuous innovation, sustainable
                                growth, and unwavering commitment to customer satisfaction. We envision a future where PARANA TOOLS sets the
                                standard for excellence in wholesale mobile solutions.
                            </p>
                        </div>
                    </section>

                    {/* Founder Section */}
                    <section className="founder-section">
                        <div className="container">
                            <h2 className="founder-title">A Word from Our Founder</h2>
                            <blockquote className="founder-quote">
                                At PARANA TOOLS, we dont just supply products – we build partnerships that last. Our commitment to
                                quality, innovation, and customer success drives everything we do.
                            </blockquote>
                            <div className="founder-attribution">
                                <p className="founder-name">~ Wasif Ali</p>
                                <p className="founder-title-text">Founder & CEO</p>
                            </div>
                        </div>
                    </section>

                    {/* Get in Touch Section */}
                    <section className="contact-section">
                        <div className="container">
                            <h2 className="contact-title">Get in Touch</h2>
                            <p className="contact-text">
                                Ready to explore partnership opportunities? Our experienced team is here to discuss your business needs and
                                provide tailored solutions that drive your success in the mobile industry.
                            </p>
                            <button className="contact-btn">
                                <i className="fas fa-envelope"></i>
                                Contact Our Team
                            </button>
                        </div>
                    </section>
                </div>
                <section className="join-network-section">
                    <div className="container">
                        <div className="join-network-content">
                            <h2 className="join-network-title">Join Our Network</h2>
                            <p className="join-network-text">
                                Become part of the PARANA TOOLS family and unlock new opportunities for business growth. Whether you are a
                                retailer, reseller, or wholesaler, we are here to support your journey to success.
                            </p>
                            <button className="start-journey-btn">
                                <i className="fas fa-handshake"></i>
                                Start Your Journey
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}

export default page