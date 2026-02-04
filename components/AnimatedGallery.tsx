"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { LiquidGlass } from "./LiquidGlass";

const images = [
    { src: "/images/built-to-impress-1.jpg", title: "Zero-Tolerance Assembly" },
    { src: "/images/modworks-3.jpg", title: "Urban Integration" },
    { src: "/images/built-to-impress-center.jpg", title: "Rapid Field Deployment" },
];

export function AnimatedGallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [150, -150]);
    const y3 = useTransform(scrollYProgress, [0, 1], [200, -100]);

    return (
        <section ref={containerRef} className="py-32 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="mb-24 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter"
                    >
                        Built to Impress.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-xl text-grey-400 max-w-2xl mx-auto"
                    >
                        See our modules in action across various deployments.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {images.map((img, i) => {
                        const y = [y1, y2, y3][i];
                        return (
                            <motion.div
                                key={i}
                                style={{ y }}
                                className="relative group"
                            >
                                <LiquidGlass className="p-2 overflow-hidden rounded-3xl" intensity="low">
                                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                                        <Image
                                            src={img.src}
                                            alt={img.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                            <h3 className="text-white text-xl font-bold">{img.title}</h3>
                                        </div>
                                    </div>
                                </LiquidGlass>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
