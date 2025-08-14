import {
    Truck,
    Clock,
    FileText,
    ShoppingCart,
    CreditCard,
    Shield,
    Phone,
    Mail,
    MapPin,
    UserCheck,
    Trash2,
    IdCard,
    Check,
    Headphones,
} from "lucide-react"

export default function TermsConditions() {
    return (
        <div className="terms-conditions">
            <section className="refer-header">
                <div className="container">
                    <h1 className="refer-title">Terms & Conditions</h1>
                </div>
            </section>

            <section className="hero-section">
                <div className="container">
                    <div className="hero-illustration">
                        <img src="/terms.png" alt="Refer & Earn Illustration" />
                    </div>
                </div>
            </section>
            <div className="container">
                <h1 className="terms-header">Terms and Conditions</h1>

                <p className="terms-intro">
                    By using our mobile accessories and tools services, you agree to be bound
                    by these terms and conditions. Please read them carefully before using our
                    platform.
                </p>

                <ul className="terms-list">
                    <li className="terms-item">
                        <div className="bullet-icon"></div>
                        <span className="item-text">
                            All content, including product descriptions, images, and text, is owned
                            by our company and protected by intellectual property laws.
                        </span>
                    </li>
                    <li className="terms-item">
                        <div className="bullet-icon"></div>
                        <span className="item-text">
                            Reproduction or distribution of our content without written permission
                            is strictly prohibited.
                        </span>
                    </li>
                    <li className="terms-item">
                        <div className="bullet-icon"></div>
                        <span className="item-text">
                            We reserve the right to correct errors in product information and
                            pricing without prior notice.
                        </span>
                    </li>
                    <li className="terms-item">
                        <div className="bullet-icon"></div>
                        <span className="item-text">
                            By continuing to use our services after changes to these terms, you
                            accept the updated conditions.
                        </span>
                    </li>
                </ul>

                <div className="contact-info">
                    <span className="contact-label">Contact:</span>
                    <a href="mailto:paranaindia@gmail.com" className="contact-link">
                        paranaindia@gmail.com
                    </a>
                </div>

                {/* Shipping and Delivery */}
                <div className="terms-section">
                    <div className="section-with-icon">
                        <Truck className="section-icon" size={18} />
                        <h2 className="section-title">Shipping and Delivery</h2>
                    </div>

                    <ul className="shipping-list">
                        <li className="shipping-item">
                            <Clock className="shipping-icon" size={18} />
                            <div className="shipping-content">
                                <div className="shipping-title">Delivery Timeframe</div>
                                <div className="shipping-description">
                                    Standard delivery takes 2-7 working days from order confirmation.
                                </div>
                            </div>
                        </li>
                        <li className="shipping-item">
                            <FileText className="shipping-icon" size={18} />
                            <div className="shipping-content">
                                <div className="shipping-title">Taxes and Customs</div>
                                <div className="shipping-description">
                                    Customers are responsible for any applicable taxes, duties, or
                                    customs fees.
                                </div>
                            </div>
                        </li>
                        <li className="shipping-item">
                            <ShoppingCart className="shipping-icon" size={18} />
                            <div className="shipping-content">
                                <div className="shipping-title">Checkout Process</div>
                                <div className="shipping-description">
                                    Please review all order details carefully before completing your
                                    purchase.
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Payments */}
                <div className="terms-section">
                    <div className="section-with-icon">
                        <CreditCard className="section-icon" size={18} />
                        <h2 className="section-title">Payments and Transactions</h2>
                    </div>

                    <div className="secure-processing">
                        <p className="secure-text">
                            Secure Processing: All payments are processed through secure, encrypted
                            channels to protect your financial information.
                        </p>
                    </div>

                    <p className="payment-text">
                        By placing an order, you agree to pay all charges associated with your
                        purchase, including applicable taxes and shipping fees.
                    </p>

                    <p className="payment-text">
                        Refunds and cancellations are subject to our refund policy. Please
                        contact our support team for assistance with returns or cancellations.
                    </p>
                </div>

                {/* Ownership */}
                <div className="terms-section">
                    <div className="section-with-icon">
                        <Shield className="section-icon" size={18} />
                        <h2 className="section-title">Ownership and Intellectual Property</h2>
                    </div>

                    <p className="section-description">
                        All content on our platform, including but not limited to text, images,
                        logos, trademarks, and software, is the exclusive property of our company
                        or our licensors.
                    </p>

                    <div className="warning-box">
                        <p className="warning-title">Important:</p>
                        <p className="warning-text">
                            Reproduction, distribution, or use of our content without explicit
                            written permission is strictly prohibited and may result in legal
                            action.
                        </p>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="terms-section">
                    <div className="section-with-icon">
                        <Phone className="section-icon" size={18} />
                        <h2 className="section-title">Contact Information</h2>
                    </div>

                    <div className="contact-details">
                        <div className="contact-item">
                            <Mail className="contact-item-icon" size={18} />
                            <span className="contact-item-text">paranaindia@gmail.com</span>
                        </div>
                        <div className="contact-item">
                            <Phone className="contact-item-icon" size={18} />
                            <span className="contact-item-text">011-40234444</span>
                        </div>
                        <div className="contact-item">
                            <MapPin className="contact-item-icon" size={18} />
                            <span className="contact-item-text">
                                Building 2745, 3rd Floor, Gali No. 23, Beadonpura, Karol Bagh, New
                                Delhi 110005
                            </span>
                        </div>
                    </div>
                </div>

                {/* Privacy Policy */}
                <div className="terms-section">
                    <div className="section-with-icon">
                        <UserCheck className="section-icon" size={18} />
                        <h2 className="section-title">Privacy Policy</h2>
                    </div>

                    {/* privacy policy content remains same */}
                </div>

                {/* Data Deletion */}
                <div className="terms-section">
                    <div className="section-with-icon">
                        <Trash2 className="section-icon" size={18} />
                        <h2 className="section-title">Data Deletion Request</h2>
                    </div>

                    <p className="section-description">
                        You have the right to request deletion of your personal data. To proceed:
                    </p>

                    <div className="deletion-steps">
                        <div className="deletion-step">
                            <Mail className="step-icon" size={18} />
                            <span className="step-text">
                                Send an email to appfeedback@paranaindia@gmail.com
                            </span>
                        </div>
                        <div className="deletion-step">
                            <IdCard className="step-icon" size={18} />
                            <span className="step-text">Provide verification of your identity</span>
                        </div>
                        <div className="deletion-step">
                            <Check className="step-icon" size={18} />
                            <span className="step-text">
                                We will send confirmation once your data has been deleted
                            </span>
                        </div>
                    </div>
                </div>

                {/* Contact Us */}
                <div className="terms-section support-section">
                    <div className="section-with-icon">
                        <Headphones className="section-icon" size={18} />
                        <h2 className="section-title">Contact Us</h2>
                    </div>

                    <p className="support-text">
                        For any questions or concerns regarding these terms or our privacy
                        policy, please contact us:
                    </p>

                    <div className="support-contacts">
                        <div className="support-contact">
                            <Mail className="support-icon" size={18} />
                            <a
                                href="mailto:appfeedback@paranaindia@gmail.com"
                                className="support-link"
                            >
                                appfeedback@paranaindia@gmail.com
                            </a>
                        </div>
                        <div className="support-contact">
                            <Phone className="support-icon" size={18} />
                            <a href="tel:01140234444" className="support-link">
                                011-40234444
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
