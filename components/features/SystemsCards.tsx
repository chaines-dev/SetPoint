"use client";

import { motion } from "framer-motion";
import { FileText, ClipboardCheck, AlertTriangle, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const cards = [
    {
        icon: FileText,
        title: "Document Control",
        description: "Every decision logged. Every revision tracked. No 'he-said-she-said.'",
        SOP: "SOP-011: Change Order Protocol",
    },
    {
        icon: ClipboardCheck,
        title: "Set-Day Checklist",
        description: "140-point inspection before the crane even sets up.",
        SOP: "SOP-042: Crane Lift Safety",
    },
    {
        icon: AlertTriangle,
        title: "Escalation Matrix",
        description: "Problems are solved in 24h, or they go up the chain. Zero bottlenecks.",
        SOP: "SOP-099: Critical Issue Path",
    },
    {
        icon: ShieldCheck,
        title: "QA & Close-Out",
        description: "We don't leave until the punch list is empty and the keys are handed over.",
        SOP: "SOP-200: Turnover Standard",
    },
];

export const SystemsCards = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, i) => (
                <div
                    key={i}
                    className="group relative h-80 bg-cyber-dark border border-cyber-dim p-6 overflow-hidden hover:border-cyber-blue/50 transition-colors duration-500"
                >
                    {/* Scanline Effect */}
                    <div className="absolute inset-0 bg-cyber-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-cyber-blue/50 transform -translate-x-full group-hover:animate-[scan_2s_linear_infinite]" />

                    {/* Icon */}
                    <div className="mb-6 p-3 bg-cyber-dim/10 w-fit rounded-sm group-hover:text-cyber-blue transition-colors">
                        <card.icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">{card.title}</h3>
                    <p className="text-cyber-gray/80 text-sm leading-relaxed mb-8">
                        {card.description}
                    </p>

                    {/* Reveal Section */}
                    <div className="absolute bottom-0 left-0 w-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-cyber-blue/10 backdrop-blur-md border-t border-cyber-blue/30 p-4">
                        <div className="flex items-center gap-2 text-xs font-mono text-cyber-blue">
                            <FileText className="w-3 h-3" />
                            {card.SOP}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
