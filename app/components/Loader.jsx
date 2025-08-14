"use client"

import { useState, useEffect } from "react"
import { Loader as LoaderIcon, Smartphone, Screwdriver, Wrench, Battery, Settings, BatteryCharging, CircuitBoard } from "lucide-react"

export default function Loader() {
    const [dots, setDots] = useState("")


    return (
        <div className="loader-overlay">
            <div className="loader-container">
                <div className="loader-animation">

                    <div className="mobile-icon">
                        <Smartphone size={48} strokeWidth={2} />
                    </div>


                    <div className="tools-orbit">
                        <div className="tool-icon tool-1">
                            <BatteryCharging size={24} />
                        </div>
                        <div className="tool-icon tool-2">
                            <Wrench size={24} />
                        </div>
                        <div className="tool-icon tool-3">
                            <Battery size={24} />
                        </div>
                        <div className="tool-icon tool-4">
                            <Settings size={24} />
                        </div>
                        <div className="tool-icon tool-5">
                            <CircuitBoard size={24} />
                        </div>
                    </div>
                </div>

                <div className="loader-text">PARANA TOOLS</div>
                <div className="loader-subtext">
                    Loading your mobile repair solutions<span className="loading-dots">{dots}</span>
                </div>
            </div>
        </div>
    )
}
