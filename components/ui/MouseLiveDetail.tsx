"use client";

import { useEffect, useRef } from "react";

export const MouseLiveDetail = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return;

            const { clientX, clientY } = e;
            const x = clientX;
            const y = clientY;

            containerRef.current.style.setProperty("--mouse-x", `${x}px`);
            containerRef.current.style.setProperty("--mouse-y", `${y}px`);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div
            ref={containerRef}
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            style={{
                "--mouse-x": "0px",
                "--mouse-y": "0px",
            } as React.CSSProperties}
        >
            {/* Spotlight Effect */}
            <div
                className="absolute inset-0 transition-opacity duration-500 opacity-40"
                style={{
                    background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(197, 160, 89, 0.03), transparent 40%)`
                }}
            />

            {/* Subtle Grid Reveal */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    maskImage: `radial-gradient(300px circle at var(--mouse-x) var(--mouse-y), black, transparent)`,
                    WebkitMaskImage: `radial-gradient(300px circle at var(--mouse-x) var(--mouse-y), black, transparent)`,
                }}
            />

            {/* Floating Particles that react to cursor proximity (Simulated via CSS for performance) */}
            {/* We can add a few fixed elements that just shimmer if we want, but the grid reveal is a strong "detail" interaction */}
        </div>
    );
};
