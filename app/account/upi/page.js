"use client"


import { Copy, Share2 } from "lucide-react"

export default function UPIDetailsPage() {
    const handleCopyUPI = () => {
        navigator.clipboard.writeText("paranatoolsonline@ybl")
        alert("UPI ID copied to clipboard!")
    }

    const handleShareDetails = () => {
        if (navigator.share) {
            navigator.share({
                title: "PARANA TOOLS UPI Details",
                text: "UPI ID: paranatoolsonline@ybl\nAccount: 50200083678029\nIFSC: HDFC0003687",
            })
        } else {
            alert("Sharing not supported on this device")
        }
    }

    return (
        <>


            <div className="upi-header">
                <div className="container">
                    <h1 className="upi-title">UPI Details</h1>
                </div>
            </div>

            <div className="container py-4">
                <div className="upi-content">
                    {/* Paytm UPI Section */}
                    <div className="paytm-section">
                        <div className="paytm-text">
                            Paytm <span className="heart">❤️</span> UPI
                        </div>
                    </div>

                    {/* QR Code Section */}
                    <div className="qr-section">
                        <div className="qr-code">
                            <img src="/qr.png" alt="UPI QR Code" className="qr-image" />
                        </div>
                    </div>

                    {/* UPI Details Form */}
                    <div className="upi-form">
                        <div className="form-group">
                            <label className="form-label">UPI ID</label>
                            <input type="text" className="form-control" value="paranatoolsonline@ybl" readOnly />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Account Holder</label>
                            <input type="password" className="form-control" value="WASIF ALI" readOnly />
                        </div>
                    </div>

                    {/* Bank Account Details */}
                    <div className="bank-details">
                        <h3 className="bank-title">Bank Account Details</h3>

                        <div className="bank-account-header">
                            <i className="fas fa-university bank-icon"></i>
                            <span className="bank-name">HDFC CURRENT ACCOUNT</span>
                        </div>

                        <div className="account-details-grid">
                            <div className="detail-group">
                                <label className="detail-label">Account Number</label>
                                <input type="text" className="form-control" value="50200083678029" readOnly />
                            </div>

                            <div className="detail-group">
                                <label className="detail-label">IFSC Code</label>
                                <input type="text" className="form-control" value="HDFC0003687" readOnly />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Account Holder Name</label>
                            <input type="text" className="form-control" value="NAME - WASIF ALI" readOnly />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="action-buttons">
                        <button className="copy-btn" onClick={handleCopyUPI}>
                            <Copy size={18} />
                            Copy UPI ID
                        </button>
                        <button className="share-btn" onClick={handleShareDetails}>
                            <Share2 size={18} />
                            Share Details
                        </button>
                    </div>
                </div>
            </div>


        </>
    )
}
