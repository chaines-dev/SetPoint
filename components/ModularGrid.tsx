"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

// Helper to generate consistent random numbers
const mulberry32 = (a: number) => {
    return function () {
        var t = (a += 0x6d2b79f5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};

export function ModularGrid() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const gridItems = useMemo(() => {
        const rand = mulberry32(12345); // Seed for consistency
        const items = [];

        // Vertical lines
        for (let i = 0; i < 15; i++) {
            const left = rand() * 100;
            const width = rand() > 0.8 ? 2 : 1;
            const opacity = 0.1 + rand() * 0.2;
            const dashed = rand() > 0.7;

            items.push({
                type: 'vertical',
                id: `v-${i}`,
                style: {
                    left: `${left}%`,
                    width: `${width}px`,
                    opacity,
                    borderLeft: dashed ? '1px dashed currentColor' : `1px solid currentColor`,
                    height: '100%'
                }
            });
        }

        // Horizontal lines
        for (let i = 0; i < 15; i++) {
            const top = rand() * 100;
            const height = rand() > 0.8 ? 2 : 1;
            const opacity = 0.1 + rand() * 0.2;
            const dashed = rand() > 0.7;

            items.push({
                type: 'horizontal',
                id: `h-${i}`,
                style: {
                    top: `${top}%`,
                    height: `${height}px`,
                    opacity,
                    borderTop: dashed ? '1px dashed currentColor' : `1px solid currentColor`,
                    width: '100%'
                }
            });
        }

        // "Modules" (Rectangles)
        for (let i = 0; i < 8; i++) {
            const top = rand() * 90;
            const left = rand() * 90;
            const width = 5 + rand() * 10;
            const height = 5 + rand() * 10;
            const opacity = 0.05 + rand() * 0.1;

            items.push({
                type: 'module',
                id: `m-${i}`,
                style: {
                    top: `${top}%`,
                    left: `${left}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                    opacity,
                    backgroundColor: 'currentColor'
                }
            });
        }

        // Cross markers
        for (let i = 0; i < 10; i++) {
            const top = rand() * 100;
            const left = rand() * 100;
            items.push({
                type: 'marker',
                id: `mark-${i}`,
                style: {
                    top: `${top}%`,
                    left: `${left}%`,
                }
            });
        }


        return items;
    }, []);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 z-0 text-blue-900/30 overflow-hidden pointer-events-none">
            {/* Base very subtle grid */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
                backgroundSize: '100px 100px'
            }} />

            {gridItems.map((item) => {
                if (item.type === 'vertical') {
                    return (
                        <div
                            key={item.id}
                            className="absolute top-0 bottom-0"
                            style={item.style}
                        />
                    );
                } else if (item.type === 'horizontal') {
                    return (
                        <div
                            key={item.id}
                            className="absolute left-0 right-0"
                            style={item.style}
                        />
                    );
                } else if (item.type === 'module') {
                    return (
                        <div
                            key={item.id}
                            className="absolute backdrop-blur-[1px]"
                            style={item.style}
                        />
                    )
                } else if (item.type === 'marker') {
                    return (
                        <div key={item.id} className="absolute w-4 h-4 -translate-x-1/2 -translate-y-1/2 opacity-40 text-blue-800" style={item.style}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                        </div>
                    )
                }
                return null;
            })}
        </div>
    );
}
