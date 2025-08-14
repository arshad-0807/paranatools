const Help = () => {
    return (
        <section className="help-section">
            <div className="container">
                <div className="help-header">
                    <h2 className="help-title">How we can help you?</h2>
                    <p className="help-subtitle">Choose your preferred way to get support</p>
                </div>

                <div className="support-options">
                    <div className="support-card">
                        <div className="support-icon whatsapp">
                            <i className="fab fa-whatsapp"></i>
                        </div>
                        <h3 className="support-method">On Chat</h3>
                        <h4 className="support-platform whatsapp">WhatsApp</h4>
                        <p className="support-description">Get instant support through WhatsApp chat</p>
                        <a href="https://wa.me/919876543210" className="support-btn whatsapp">
                            Chat Now
                        </a>
                    </div>

                    <div className="support-card">
                        <div className="support-icon email">
                            <i className="fas fa-envelope"></i>
                        </div>
                        <h3 className="support-method">On Chat</h3>
                        <h4 className="support-platform email">Email</h4>
                        <p className="support-description">Send us an email and we'll get back to you</p>
                        <a href="mailto:paranaindia@gmail.com" className="support-btn email">
                            Send Email
                        </a>
                    </div>
                </div>

                <div className="support-hours">
                    <div className="hours-icon">
                        <i className="fas fa-clock"></i>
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
                                <i className="fas fa-question"></i>
                            </div>
                            <p className="quick-help-label">FAQ</p>
                        </div>

                        <div className="quick-help-card">
                            <div className="quick-help-icon guides">
                                <i className="fas fa-comments"></i>
                            </div>
                            <p className="quick-help-label">Guides</p>
                        </div>

                        <div className="quick-help-card">
                            <div className="quick-help-icon tutorials">
                                <i className="fas fa-video"></i>
                            </div>
                            <p className="quick-help-label">Tutorials</p>
                        </div>

                        <div className="quick-help-card">
                            <div className="quick-help-icon call">
                                <i className="fas fa-phone"></i>
                            </div>
                            <p className="quick-help-label">Call Us</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Help
