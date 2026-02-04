"use client";

import { Section } from "@/components/layout/Section";
import { BuildSequence } from "@/components/features/BuildSequence";
import { ProcessInfoGrid } from "@/components/features/ProcessInfoGrid";
import { motion } from "framer-motion";

export default function HowItWorks() {
    return (
        <div className="bg-navy-900 min-h-screen">
            <Section className="py-32 text-center" gridOverlay>
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter"
                >
                    The Process
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-xl text-grey-300 max-w-2xl mx-auto"
                >
                    From factory gate to front door keys. A systematic approach to execution.
                </motion.p>
            </Section>

            {/* Interactive 3D Process Visualizer */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="w-full"
            >
                <ProcessInfoGrid />
            </motion.div>

            <Section className="py-24 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-navy-800 rounded-3xl p-12 border border-navy-700 shadow-2xl max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl font-bold text-white mb-8">Looking to Scale?</h2>
                    <p className="text-grey-300 mx-auto text-lg leading-relaxed">
                        Our process is built for repetition. Once we standardize your product execution, we can deploy teams to manage 10, 50, or 100+ units a year.
                    </p>
                </motion.div>
            </Section>
        </div>
    );
}
