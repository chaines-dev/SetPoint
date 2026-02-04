"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HUDConsoleLineProps {
    lines: string[];
}

export const HUDConsoleLine = ({ lines }: HUDConsoleLineProps) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % lines.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [lines.length]);

    return (
        <div className="flex items-center gap-2 font-mono text-xs md:text-sm text-white/90">
            <span className="animate-pulse text-white">▶</span>
            <div className="relative h-6 overflow-hidden w-full">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "circOut" }}
                        className="absolute top-0 left-0"
                    >
                        STATUS: {lines[index]}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};
