"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ZONES = [
    {
        id: "foundation",
        label: "Foundation Interface",
        description: "Laser-scanned verifies ensure < 3mm tolerance before modules ever leave the factory.",
        stats: ["PRE-POUR SCAN: PASS", "ANCHOR ALIGNMENT: 99.9%", "LEVEL VARIANCE: 0.1%"],
        cx: 200, cy: 300, r: 15
    },
    {
        id: "logistics",
        label: "Just-In-Time Logistics",
        description: "Choreographed delivery sequencing eliminates double-handling and site congestion.",
        stats: ["ROUTE: OPTIMIZED", "STAGING: ZERO-FOOTPRINT", "CRANE TIME: MINIMIZED"],
        cx: 80, cy: 220, r: 15
    },
    {
        id: "assembly",
        label: "Precision Assembly",
        description: "Modules are locked into place using mechanical guidance systems, not manual positioning.",
        stats: ["VERTICALITY: PERFECT", "CONNECTION: SEALED", "SAFETY: 100%"],
        cx: 200, cy: 150, r: 15
    },
    {
        id: "envelope",
        label: "Weather Tight Stitch",
        description: "Same-day weatherproofing protects the asset immediately upon placement.",
        stats: ["WATER INTRUSION: NONE", "AIR BARRIER: CONTINUOUS", "THERMAL BRIDGE: BROKEN"],
        cx: 320, cy: 150, r: 15
    }
];

export const InteractiveSystem = () => {
    const [activeZone, setActiveZone] = useState(ZONES[0]);

    return (
        <div className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden bg-navy-900/50 border border-white/10 shadow-2xl backdrop-blur-sm group">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[length:20px_20px] opacity-10 pointer-events-none" />

            <div className="absolute inset-0 flex flex-col md:flex-row">

                {/* Visual Area */}
                <div className="relative flex-1 h-full min-h-[300px]">
                    <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-xl">
                        <defs>
                            <linearGradient id="beam-grad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="rgba(197, 160, 89, 0)" />
                                <stop offset="50%" stopColor="rgba(197, 160, 89, 0.5)" />
                                <stop offset="100%" stopColor="rgba(197, 160, 89, 0)" />
                            </linearGradient>
                        </defs>

                        {/* House Schematic Wireframe */}
                        <g opacity="0.4" stroke="white" strokeWidth="1" fill="none">
                            {/* Foundation */}
                            <path d="M50 300 L350 300 L350 340 L50 340 Z" />
                            {/* Ground Floor */}
                            <path d="M70 300 L70 180 L330 180 L330 300" />
                            {/* Second Floor */}
                            <path d="M70 180 L70 80 L330 80 L330 180 Z" />
                            {/* Roof */}
                            <path d="M60 80 L200 20 L340 80" />
                        </g>

                        {/* Connection Lines connecting hotspots to the visual center or context */}
                        {ZONES.map((zone) => {
                            const isActive = activeZone.id === zone.id;
                            return (
                                <g key={zone.id}
                                    onClick={() => setActiveZone(zone)}
                                    className="cursor-pointer transition-all duration-300"
                                    style={{ opacity: isActive ? 1 : 0.4 }}
                                >
                                    {/* Pulse Effect for Active */}
                                    {isActive && (
                                        <motion.circle
                                            cx={zone.cx} cy={zone.cy} r={zone.r * 2}
                                            stroke="#C5A059" strokeWidth="1" fill="none"
                                            initial={{ scale: 0.8, opacity: 0.8 }}
                                            animate={{ scale: 1.5, opacity: 0 }}
                                            transition={{ repeat: Infinity, duration: 1.5 }}
                                        />
                                    )}

                                    {/* The Dot */}
                                    <circle cx={zone.cx} cy={zone.cy} r={6} fill={isActive ? "#C5A059" : "#ffffff"} />
                                    <circle cx={zone.cx} cy={zone.cy} r={12} stroke={isActive ? "#C5A059" : "#ffffff"} strokeWidth="1" fill="rgba(0,0,0,0.5)" />

                                    {/* Label Line */}
                                    <line x1={zone.cx} y1={zone.cy} x2={zone.cx + 20} y2={zone.cy - 20} stroke={isActive ? "#C5A059" : "white"} strokeWidth="1" />
                                    <text x={zone.cx + 25} y={zone.cy - 20} fill={isActive ? "#C5A059" : "white"} fontSize="10" fontWeight="bold" dy="3">
                                        {zone.id.toUpperCase()}
                                    </text>
                                </g>
                            );
                        })}

                        {/* Active Zone Highlight Geometry */}
                        <AnimatePresence>
                            {activeZone.id === 'foundation' && (
                                <motion.path
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    d="M50 300 L350 300 L350 340 L50 340 Z"
                                    fill="rgba(197, 160, 89, 0.2)"
                                    stroke="#C5A059"
                                    strokeWidth="2"
                                />
                            )}
                            {activeZone.id === 'assembly' && (
                                <motion.path
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    d="M70 180 L70 80 L330 80 L330 180 Z"
                                    fill="rgba(197, 160, 89, 0.2)"
                                    stroke="#C5A059"
                                    strokeWidth="2"
                                />
                            )}
                            {/* Add more specific highlights if needed */}
                        </AnimatePresence>
                    </svg>
                </div>

                {/* Info Panel */}
                <div className="w-full md:w-[280px] bg-navy-950/80 border-t md:border-t-0 md:border-l border-white/10 p-6 flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeZone.id}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="text-xs font-mono text-gold mb-2 tracking-widest uppercase">
                                System Status: Active
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{activeZone.label}</h3>
                            <p className="text-sm text-grey-300 leading-relaxed mb-6">
                                {activeZone.description}
                            </p>

                            <div className="space-y-3">
                                {activeZone.stats.map((stat, i) => (
                                    <div key={i} className="flex items-center gap-3 text-xs md:text-sm text-white/80 border-b border-white/5 pb-2">
                                        <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                                        <span className="font-mono">{stat}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Corner UI */}
            <div className="absolute top-4 left-4 text-[10px] text-white/30 font-mono">
                MODWORKS.OS v2.4
            </div>
        </div>
    );
};
