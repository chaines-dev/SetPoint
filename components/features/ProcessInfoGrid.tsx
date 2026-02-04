"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const steps = [
    {
        id: "01",
        title: "Pre-Construction & Logistics",
        desc: "We act as a crucial partner from the start, providing expertise in feasibility studies, trucking routes, and crane logistics. We coordinate with manufacturers to plan the fastest, safest installation schedule possible.",
        image: "/images/modworks-2.jpg"
    },
    {
        id: "02",
        title: "Foundation & Site Readiness",
        desc: "A precise foundation is essential. We perform rigorous site inspections to verify concrete accuracy before modules arrive, ensuring the site is fully prepped for heavy equipment and efficient delivery.",
        image: "/images/site-readiness-final.jpg"
    },
    {
        id: "03",
        title: "Modular Installation",
        desc: "Our specialized crews manage the entire 'house set' with extraordinary precision. Using advanced rigging and cranes, we transport, unload, and set each unit to achieve a perfect structural lock.",
        image: "/images/crane-lift-sequence.png"
    },
    {
        id: "04",
        title: "Completion & Turnover",
        desc: "We handle immediate weather-proofing, structural tie-ins, and utility connections. From exterior siding to interior finishes, we manage the final stage to ensure the building is move-in ready.",
        image: "/images/completed-apartments.png"
    }
];

export const ProcessInfoGrid = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div className="w-full max-w-7xl mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[500px]">
                {steps.map((step, index) => (
                    <motion.div
                        key={step.id}
                        onHoverStart={() => setHoveredIndex(index)}
                        onHoverEnd={() => setHoveredIndex(null)}
                        className={`relative rounded-3xl overflow-hidden cursor-pointer border border-white/10 transition-colors duration-500 bg-navy-900 group`}
                        animate={{
                            flex: hoveredIndex === index ? 3 : 1,
                            backgroundColor: hoveredIndex === index ? "#0B1121" : "#162032" // Navy 900 vs 800
                        }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                        {/* Optional Background Image */}
                        {step.image && (
                            <motion.div
                                className="absolute inset-0 z-0"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: hoveredIndex === index ? 1 : 0.3 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-100"
                                    style={{ backgroundImage: `url(${step.image})` }}
                                />
                                {/* removed inner overlay */}
                            </motion.div>
                        )}

                        {/* Background Gradient on Active - Reduced opacity for visibility */}
                        <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90 transition-opacity duration-500 ${hoveredIndex === index ? 'opacity-100' : 'opacity-60'}`} />

                        {/* Active Border Glow */}
                        <div className={`absolute inset-0 border-2 rounded-3xl transition-opacity duration-500 ${hoveredIndex === index ? 'border-gold opacity-100' : 'border-transparent opacity-0'}`} />

                        <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                            {/* Header */}
                            <div className="flex justify-between items-start">
                                <span className={`text-5xl font-black transition-colors duration-300 ${hoveredIndex === index ? 'text-gold' : 'text-white/20'}`}>
                                    {step.id}
                                </span>
                                <div className={`w-8 h-8 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 ${hoveredIndex === index ? 'bg-gold border-gold text-navy-900 rotate-45' : 'text-white/40'}`}>
                                    <span className="text-lg">→</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div>
                                <h3 className={`text-2xl font-bold text-white mb-4 transition-transform duration-300 ${hoveredIndex === index ? 'translate-y-0' : 'translate-y-0'}`}>
                                    {step.title}
                                </h3>

                                <div className="overflow-hidden">
                                    <motion.p
                                        className="text-grey-300 text-lg leading-relaxed"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{
                                            opacity: hoveredIndex === index ? 1 : 0,
                                            y: hoveredIndex === index ? 0 : 20,
                                            height: hoveredIndex === index ? "auto" : 0
                                        }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        {step.desc}
                                    </motion.p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
