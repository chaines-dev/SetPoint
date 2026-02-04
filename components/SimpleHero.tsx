"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export function SimpleHero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center bg-navy-950 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/modular-delivery.jpg"
                    alt="High-precision modular construction"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-navy-950/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/20" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 backdrop-blur-sm"
                >
                    <span className="text-gold font-medium tracking-wide uppercase text-sm">
                        Next-Gen Construction
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tight leading-tight"
                >
                    Factory Precision. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light">
                        Delivered Onsite.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="text-xl md:text-2xl text-grey-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed"
                >
                    We bridge the gap between manufacturing and installation. High-tolerance assembly for the modern job site.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <button className="px-10 py-5 bg-gold hover:bg-gold-light text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-gold/20">
                        Start Your Project
                    </button>
                    <button className="px-10 py-5 border border-grey-700 hover:border-white text-white font-medium rounded-lg transition-colors bg-navy-900/50 backdrop-blur-sm">
                        View Our Work
                    </button>
                </motion.div>
            </div>

            {/* Simple decorative line */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, delay: 0.2 }}
                className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent"
            />
        </section>
    );
}
