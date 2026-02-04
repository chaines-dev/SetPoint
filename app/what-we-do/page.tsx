"use client";

import { Section } from "@/components/layout/Section";
import { Award } from "lucide-react";
import { motion } from "framer-motion";
import { ServiceGrid } from "@/components/features/ServiceGrid";

export default function WhatWeDo() {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <Section className="pt-40 pb-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-grey-50 -skew-x-12 transform origin-top-right z-0" />
                
                <div className="relative z-10 max-w-5xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h4 className="text-gold font-bold tracking-widest uppercase mb-4 text-sm">Our Expertise</h4>
                        <h1 className="text-6xl md:text-8xl font-bold text-navy-900 mb-8 tracking-tight leading-[0.9]">
                            Not Just Modular.<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-dark">Mastered.</span>
                        </h1>
                        <p className="text-2xl text-grey-600 max-w-2xl leading-relaxed">
                            We take the complexity out of modular construction with a seamless, end-to-end site execution service that standardizes quality.
                        </p>
                    </motion.div>
                </div>
            </Section>

            {/* Core Services Grid */}
            <Section className="py-20 bg-grey-50">
                <div className="max-w-7xl mx-auto px-6 min-h-[600px] flex items-center justify-center">
                    <ServiceGrid />
                </div>
            </Section>

            {/* Feature / Why Us Section - Split Layout */}
            <Section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
                            Bridging the Gap Between <br />
                            <span className="text-grey-400">Factory & Foundation.</span>
                        </h2>
                        <p className="text-lg text-grey-600 mb-8 leading-relaxed">
                            Traditional general contractors often struggle with the nuances of modular construction. That's where we come in. We speak the language of the factory and understand the realities of the site.
                        </p>
                        
                        <div className="space-y-6">
                            {[
                                { title: "Single Point of Contact", desc: "No more finger-pointing between transport, crane, and set crews." },
                                { title: "Cost Certainty", desc: "Fixed pricing models that protect your project budget." },
                                { title: "Speed to Market", desc: "Optimized schedules that leverage the true speed of modular." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                                        <Award className="w-3.5 h-3.5 text-gold-dark" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-navy-900">{item.title}</h4>
                                        <p className="text-sm text-grey-500">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative h-[600px] bg-grey-100 rounded-3xl overflow-hidden"
                    >
                        {/* Abstract Visual Representation */}
                        <div className="absolute inset-0 bg-gradient-to-br from-grey-200 to-grey-300 opacity-50" />
                        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-2 p-2">
                            <div className="bg-white/50 rounded-2xl backdrop-blur-sm" />
                            <div className="bg-gold/10 rounded-2xl backdrop-blur-sm" />
                            <div className="bg-navy-900/5 rounded-2xl backdrop-blur-sm col-span-2 flex items-center justify-center">
                                <span className="text-grey-400 font-medium">Site Overview</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* Call to Action */}
            <Section className="py-24 bg-navy-900 text-center">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-white mb-6">Ready to Streamline Your Project?</h2>
                    <p className="text-lg text-grey-300 mb-10">
                        Let's discuss how ModWorks can bring certainty to your next modular development.
                    </p>
                    <button className="bg-gold hover:bg-gold-light text-navy-900 font-bold py-4 px-10 rounded-full transition-all text-lg shadow-lg hover:shadow-gold/20">
                        Start a Conversation
                    </button>
                </div>
            </Section>
        </div>
    );
}
