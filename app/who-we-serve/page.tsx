"use client";

import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function WhoWeServe() {
    const clients = [
        {
            title: "Modular Manufacturers",
            description: "You build precise product, but site errors kill your margins and brand.",
            bullets: [
                "Stop flying your factory team to fix site issues",
                "Protect your warranty from 3rd party contractor errors",
                "Scale into new regions without hiring local superintendents"
            ],
            primary: true,
            detail: "Our teams are factory-trained to understand the specific tolerances of your modules. We don't just 'make it work'; we execute to the drawing."
        },
        {
            title: "Developers",
            description: "You want the speed of modular, but not the headache of managing the stitch.",
            bullets: [
                "One contract for all site work",
                "Guaranteed schedule performance",
                "Turnkey delivery from foundation to occupancy"
            ],
            primary: false,
            detail: "Eliminate the finger-pointing between factory and GC. Modworks bridges the gap, taking full ownership of the critical verify-set-stitch sequence."
        },
        {
            title: "Landowners / Programs",
            description: "Executing multiple units across distributed sites.",
            bullets: [
                "Consistent standard across all sites",
                "Centralized reporting dashboard",
                "Program-level logistics management"
            ],
            primary: false,
            detail: "We provide a unified execution layer for scattered sites, giving you a single dashboard for progress monitoring across your entire portfolio."
        }
    ];

    return (
        <div className="bg-navy-900 min-h-screen">
            <Section className="py-32 text-center relative overflow-hidden" gridOverlay>
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-navy-600/20 rounded-full blur-[120px] pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
                        Who We Serve
                    </h1>
                    <p className="text-xl text-grey-300 max-w-2xl mx-auto">
                        Partners who demand precision. We align with those who refuse to compromise on quality in the final mile.
                    </p>
                </motion.div>
            </Section>

            <Section>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {clients.map((client, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 0.6 }}
                            whileHover={{ y: -10 }}
                            className={`relative p-8 rounded-2xl border flex flex-col transition-all duration-300 group
                                ${client.primary
                                    ? 'border-gold/50 bg-navy-800 shadow-[0_0_50px_rgba(212,175,55,0.1)]'
                                    : 'border-navy-700 bg-navy-900/50 hover:border-gold/30 hover:bg-navy-800'
                                }
                            `}
                        >
                            {client.primary && (
                                <div className="absolute top-0 right-0 bg-gold text-navy-950 text-xs font-bold px-4 py-1.5 rounded-bl-xl rounded-tr-xl uppercase tracking-wider">
                                    Primary Focus
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className={`text-3xl font-bold mb-4 uppercase tracking-tight ${client.primary ? 'text-gold' : 'text-white group-hover:text-gold-light'} transition-colors`}>
                                    {client.title}
                                </h3>
                                <div className="h-1 w-12 bg-gold/30 rounded-full mb-6 group-hover:w-full group-hover:bg-gold transition-all duration-500" />

                                <p className="text-grey-300 mb-8 min-h-[80px] text-lg font-light leading-relaxed">
                                    {client.description}
                                </p>
                            </div>

                            <div className="flex-grow space-y-6">
                                <ul className="space-y-4">
                                    {client.bullets.map((b, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-grey-400 group-hover:text-grey-200 transition-colors">
                                            <span className="text-gold mt-1">›</span>
                                            {b}
                                        </li>
                                    ))}
                                </ul>

                                {/* Additional Detailed Content Reveal */}
                                <div className="pt-6 border-t border-navy-700/50">
                                    <p className="text-sm text-gold/80 italic">
                                        &quot;{client.detail}&quot;
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 pt-4">
                                <Button href="/contact" variant={client.primary ? 'primary' : 'secondary'} className={`w-full ${client.primary ? 'bg-gold text-navy-950 hover:bg-white' : 'border-grey-700 text-white hover:border-gold hover:text-gold'}`}>
                                    Start Conversation
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Section>
        </div>
    );
}
