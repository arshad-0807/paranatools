"use client"

import { useState } from "react"

import { ChevronLeft, Trash2, Edit3 } from "lucide-react"

export default function SavedAddressPage() {
    const [selectedAddress, setSelectedAddress] = useState("home")

    const addresses = [
        {
            id: "home",
            name: "Aarav Mehta",
            type: "Home",
            isDefault: true,
            address: "123, Green Valley Apartments",
            area: "Sector 18, Noida",
            state: "Uttar Pradesh - 201301",
            mobile: "9876543210",
        },
        {
            id: "work",
            name: "Aarav Mehta",
            type: "Work",
            isDefault: false,
            address: "45, Tech Hub Building",
            area: "Cyber City, Gurgaon",
            state: "Haryana - 122002",
            mobile: "9876543210",
        },
    ]

    const handleAddressSelect = (addressId) => {
        setSelectedAddress(addressId)
    }

    const handleDeleteAddress = (addressId) => {
        console.log("Delete address:", addressId)
    }

    const handleEditAddress = (addressId) => {
        console.log("Edit address:", addressId)
    }

    const handleAddNewAddress = () => {
        console.log("Add new address")
    }

    const handleGoBack = () => {
        window.history.back()
    }

    return (
        <div className="min-vh-100 d-flex flex-column">


            {/* Page Header */}
            <div className="address-header">
                <div className="container">
                    <h1 className="address-title">Saved Address</h1>
                </div>
            </div>

            {/* Main Content */}
            <div className="container flex-grow-1 py-4">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        {/* Back Button */}
                        <div className="back-button-container">
                            <button className="back-btn" onClick={handleGoBack}>
                                <ChevronLeft size={20} />
                                Back
                            </button>
                        </div>

                        {/* Address Cards */}
                        <div className="address-cards">
                            {addresses.map((address) => (
                                <div key={address.id} className="address-card">
                                    <div className="address-card-header">
                                        <div className="address-selection">
                                            <input
                                                type="radio"
                                                id={address.id}
                                                name="selectedAddress"
                                                checked={selectedAddress === address.id}
                                                onChange={() => handleAddressSelect(address.id)}
                                                className="address-radio"
                                            />
                                            <label htmlFor={address.id} className="address-name">
                                                {address.name}
                                                {address.isDefault && <span className="default-badge">(Default)</span>}
                                            </label>
                                        </div>
                                        <div className="address-type-badge">{address.type}</div>
                                    </div>

                                    <div className="address-details">
                                        <p className="address-line">{address.address}</p>
                                        <p className="address-line">{address.area}</p>
                                        <p className="address-line">{address.state}</p>
                                        <p className="mobile-number">
                                            <strong>Mobile:</strong> {address.mobile}
                                        </p>
                                    </div>

                                    <div className="address-actions">
                                        <button className="action-btn delete-btn" onClick={() => handleDeleteAddress(address.id)}>
                                            <Trash2 size={16} />
                                        </button>
                                        <button className="action-btn edit-btn" onClick={() => handleEditAddress(address.id)}>
                                            <Edit3 size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Add New Address Button */}
                        <button className="add-address-btn" onClick={handleAddNewAddress}>
                            + ADD NEW ADDRESS
                        </button>
                    </div>
                </div>
            </div>


        </div>
    )
}
