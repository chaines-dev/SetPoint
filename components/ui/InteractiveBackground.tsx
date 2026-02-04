"use client";

import { useEffect, useRef } from "react";

export function InteractiveBackground() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black">
            {/* Deep animated gradient background */}
            <div className="absolute inset-0 opacity-40">
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] animate-float bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-[#000000] to-[#000000]" />
            </div>

            {/* Subtle Grid Pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(to right, #4a4a4a 1px, transparent 1px),
                                    linear-gradient(to bottom, #4a4a4a 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Ambient Glows */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse delay-1000" />
            </div>

            {/* Glass Overlay for depth */}
            <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-[1px]" />
        </div>
    );
}
