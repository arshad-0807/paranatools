import { Phone, Mail, Box, CreditCard, Clock } from "lucide-react";

export default function RefundPolicy() {
    return (
        <div className="refund-policy">
            <section className="refer-header">
                <div className="container">
                    <h1 className="refer-title">Refund Policy</h1>
                </div>
            </section>

            <section className="hero-section">
                <div className="container">
                    <div className="hero-illustration">
                        <img src="/refund.png" alt="Refer & Earn Illustration" />
                    </div>
                </div>
            </section>
            <div className="container">
                <h1 className="policy-header">Seamless Product Replacement – Your Satisfaction, Our Priority</h1>

                <p className="policy-intro">
                    At our company, we take pride in delivering high-quality products that meet your expectations. However, if you
                    encounter any issues with your purchase, we are committed to making it right through our hassle-free
                    replacement process.
                </p>

                <div className="policy-section">
                    <h2 className="section-title">When Can You Request a Replacement?</h2>
                    <ul className="replacement-list">
                        <li className="replacement-item">
                            <div className="bullet-icon"></div>
                            <div className="item-content">
                                <div className="item-title">Manufacturing defects:</div>
                                <div className="item-description">
                                    If your product has any manufacturing flaws or does not function as intended
                                </div>
                            </div>
                        </li>
                        <li className="replacement-item">
                            <div className="bullet-icon"></div>
                            <div className="item-content">
                                <div className="item-title">Shipping damage:</div>
                                <div className="item-description">Items damaged during transit or delivery</div>
                            </div>
                        </li>
                        <li className="replacement-item">
                            <div className="bullet-icon"></div>
                            <div className="item-content">
                                <div className="item-title">Timely request:</div>
                                <div className="item-description">Replacement must be requested within 10 days of delivery</div>
                            </div>
                        </li>
                    </ul>
                </div>

                <div className="policy-section">
                    <h2 className="section-title">How the Replacement Process Works</h2>
                    <div className="process-steps">
                        <div className="process-step">
                            <div className="step-title">Initiate a Request</div>
                            <div className="step-description">
                                Log into your account, navigate to My Orders, find your purchase, and click the Return/Replace
                                button to start the process.
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-title">Verification & Approval</div>
                            <div className="step-description">
                                Our team may request photos or additional information to verify the issue. Well review and approve
                                eligible requests promptly.
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-title">Return the Item (If Applicable)</div>
                            <div className="step-description">
                                If required, well provide a prepaid return label. Simply package the item securely and drop it off at
                                the designated location.
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-title">Receive Your Replacement</div>
                            <div className="step-description">
                                Your replacement ships within 24 hours of approval and typically arrives within 3-4 business days.
                            </div>
                        </div>
                    </div>
                </div>

                <div className="policy-section">
                    <h2 className="section-title">Our Commitment to You</h2>
                    <p className="commitment-text">
                        We believe in providing top-tier customer service without unnecessary delays. Your peace of mind is our
                        priority, and were here to ensure your shopping experience exceeds expectations every time.
                    </p>
                </div>



                <div className="contact-section">
                    <h3 className="contact-question">Still have questions?</h3>
                    <div className="contact-buttons">
                        <a href="tel:01140234444" className="contact-btn phone">
                            <Phone size={18} />
                            01140234444
                        </a>
                        <a href="mailto:paranaindia@gmail.com" className="contact-btn email">
                            <Mail size={18} />
                            paranaindia@gmail.com
                        </a>
                    </div>
                </div>

                <div className="timeline-section">
                    <h2 className="section-title">Timeline for Refunds</h2>
                    <p className="timeline-intro">
                        Thank you for your purchase! If you need to return your item for a refund,
                        please review our refund eligibility criteria below:
                    </p>

                    <div className="eligibility-box">
                        <h3 className="eligibility-title">Refund Eligibility Requirements:</h3>
                        <ul className="eligibility-list">
                            <li className="eligibility-item">
                                <Box className="eligibility-icon" size={18} />
                                Return must be initiated within 10 calendar days of delivery
                            </li>
                            <li className="eligibility-item">
                                <Box className="eligibility-icon" size={18} />
                                Product must be undamaged and in original condition with all packaging
                            </li>
                            <li className="eligibility-item">
                                <CreditCard className="eligibility-icon" size={18} />
                                Refunds are processed back to the original payment method
                            </li>
                            <li className="eligibility-item">
                                <Clock className="eligibility-icon" size={18} />
                                Credit card refunds typically take 5-10 business days to appear
                            </li>
                        </ul>
                    </div>

                    <div className="non-eligible-section">
                        <h3 className="non-eligible-title">Non-Eligible Returns:</h3>
                        <p className="non-eligible-text">
                            Items that are damaged by user error or returned after the 10-day window
                            are not eligible for refund.
                        </p>
                    </div>
                </div>

                <div className="support-footer">
                    <h3 className="support-title">Need Additional Support?</h3>
                    <p className="support-description">
                        Our customer service team is here to help with any questions or concerns.
                    </p>
                    <div className="support-buttons">
                        <a href="tel:01140234444" className="support-btn">
                            <Phone size={18} />
                            01140234444
                        </a>
                        <a href="mailto:paranaindia@gmail.com" className="support-btn">
                            <Mail size={18} />
                            paranaindia@gmail.com
                        </a>
                    </div>
                </div>

            </div>
        </div>
    )
}
