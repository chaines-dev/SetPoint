"use client";

import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";

interface Sparkle {
    id: number;
    x: number;
    y: number;
}

export const ClickSparkle = () => {
    const [sparkles, setSparkles] = useState<Sparkle[]>([]);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const newSparkle = { id: Date.now(), x: e.clientX, y: e.clientY };
            setSparkles((prev) => [...prev, newSparkle]);

            // Cleanup sparkle after animation
            setTimeout(() => {
                setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
            }, 1000);
        };

        window.addEventListener("click", handleClick);
        return () => window.removeEventListener("click", handleClick);
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            <AnimatePresence>
                {sparkles.map((sparkle) => (
                    <motion.div
                        key={sparkle.id}
                        initial={{ scale: 0, opacity: 1 }}
                        animate={{ scale: 5, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="absolute h-6 w-6 rounded-full border-2 border-blue-600 bg-blue-500/50 blur-[0px]"
                        style={{
                            left: sparkle.x - 12,
                            top: sparkle.y - 12,
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};
