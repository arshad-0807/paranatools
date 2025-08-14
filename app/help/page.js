import {
    MessageCircle,
    Mail,
    Clock,
    HelpCircle,
    MessagesSquare,
    Video,
    Phone,
} from "lucide-react";
import Link from "next/link";

export default function Help() {
    return (
        <>
            <section className="refer-header">
                <div className="container">
                    <h1 className="refer-title">Help</h1>
                </div>
            </section>

            <section className="hero-section">
                <div className="container">
                    <div className="hero-illustration">
                        <img src="/help.png" alt="Refer & Earn Illustration" />
                    </div>
                </div>
            </section>
            <section className="help-section">

                <div className="container">
                    <div className="help-header">
                        <h2 className="help-title">How we can help you?</h2>
                        <p className="help-subtitle">
                            Choose your preferred way to get support
                        </p>
                    </div>

                    <div className="support-options">
                        <div className="support-card">
                            <div className="support-icon whatsapp">
                                <MessageCircle size={20} />
                            </div>
                            <h3 className="support-method">On Chat</h3>
                            <h4 className="support-platform whatsapp">WhatsApp</h4>
                            <p className="support-description">
                                Get instant support through WhatsApp chat
                            </p>
                            <Link
                                href="https://wa.me/919876543210"
                                className="support-btn whatsapp"
                            >
                                Chat Now
                            </Link>
                        </div>

                        <div className="support-card">
                            <div className="support-icon email">
                                <Mail size={20} />
                            </div>
                            <h3 className="support-method">On Chat</h3>
                            <h4 className="support-platform email">Email</h4>
                            <p className="support-description">
                                Send us an email and well get back to you
                            </p>
                            <a
                                href="mailto:paranaindia@gmail.com"
                                className="support-btn email"
                            >
                                Send Email
                            </a>
                        </div>
                    </div>

                    <div className="support-hours">
                        <div className="hours-icon">
                            <Clock size={20} />
                        </div>
                        <h3 className="hours-title">Support Hours</h3>
                        <div className="hours-schedule">
                            <div>Monday - Friday: 9:00 AM - 6:00 PM</div>
                            <div>Saturday - Sunday: 10:00 AM - 4:00 PM</div>
                        </div>
                    </div>

                    <div className="quick-help">
                        <h3 className="quick-help-title">Quick Help</h3>
                        <div className="quick-help-grid">
                            <div className="quick-help-card">
                                <div className="quick-help-icon faq">
                                    <HelpCircle size={20} />
                                </div>
                                <p className="quick-help-label">FAQ</p>
                            </div>

                            <div className="quick-help-card">
                                <div className="quick-help-icon guides">
                                    <MessagesSquare size={20} />
                                </div>
                                <p className="quick-help-label">Guides</p>
                            </div>

                            <div className="quick-help-card tutorials">
                                <div className="quick-help-icon">
                                    <Video size={20} />
                                </div>
                                <p className="quick-help-label">Tutorials</p>
                            </div>

                            <div className="quick-help-card">
                                <div className="quick-help-icon call">
                                    <Phone size={20} />
                                </div>
                                <p className="quick-help-label">Call Us</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
