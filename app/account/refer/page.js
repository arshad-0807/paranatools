"use client"
import { Check, Copy, CopyCheck } from "lucide-react"
import { useState } from "react"

export default function ReferPage() {
    const [copied, setCopied] = useState(false)
    const referralCode = "bVbRQQMPwT"

    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralCode)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const shareReferral = () => {
        if (navigator.share) {
            navigator.share({
                title: "Join PARANA TOOLS",
                text: `Use my referral code ${referralCode} to get amazing deals on mobile repair tools!`,
                url: window.location.origin,
            })
        } else {
            // Fallback for browsers that don't support Web Share API
            const text = `Use my referral code ${referralCode} to get amazing deals on mobile repair tools! Visit ${window.location.origin}`
            navigator.clipboard.writeText(text)
            alert("Referral link copied to clipboard!")
        }
    }

    return (
        <div className="min-vh-100 d-flex flex-column">
            {/* Hero Section */}
            <section className="refer-header">
                <div className="container">
                    <h1 className="refer-title">Refer & Earn</h1>
                </div>
            </section>

            <section className="hero-section">
                <div className="container">
                    <div className="hero-illustration">
                        <img src="/refer.png" alt="Refer & Earn Illustration" />
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="flex-grow-1">
                <div className="refer-content">
                    {/* Share Section */}
                    <div className="share-section">
                        <div className="share-header">
                            <div className="share-icon">
                                <i className="fas fa-gift"></i>
                            </div>
                            <h2 className="share-title">Share your referral</h2>
                        </div>
                        <p className="share-description">
                            Invite your friends via SMS / Email / WhatsApp and earn rewards when they join!
                        </p>
                    </div>

                    {/* Referral Code Section */}
                    <div className="referral-code-section">
                        <h3 className="code-title">Your Referral Code</h3>
                        <div className="code-container">
                            <input type="text" value={referralCode} readOnly className="referral-code" />
                            <button onClick={copyToClipboard} className="copy-code-btn" title="Copy code">
                                {copied ? <CopyCheck size={16} /> : <Copy size={16} />}

                            </button>
                        </div>
                        <p className="copy-hint">Tap to copy</p>
                    </div>

                    {/* Share Button */}
                    <button onClick={shareReferral} className="share-now-btn">
                        <i className="fas fa-share-alt"></i>
                        Share Now
                    </button>

                    {/* Terms Link */}
                    <div className="terms-link">
                        <a href="/terms">T&C Apply</a>
                    </div>
                </div>
            </main>
        </div>
    )
}
