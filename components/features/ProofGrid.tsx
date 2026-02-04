import { TrendingUp, Users, CheckSquare } from "lucide-react";
import { PrecisionBadge } from "@/components/ui/PrecisionBadge";

const capabilities = [
    {
        label: "Modular Set-Day Leadership",
        value: "100%",
        sub: "On-Schedule",
    },
    {
        label: "Site Trade Management",
        value: "35+",
        sub: "Trades Managed",
    },
    {
        label: "Repeatable SOPs",
        value: "250+",
        sub: "Standard Processes",
    },
    {
        label: "Built to Scale",
        value: "300",
        sub: "Homes / Year Capacity",
    },
];

export const ProofGrid = () => {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 border-y border-cyber-dim py-12 bg-cyber-black/50">
            {capabilities.map((cap, i) => (
                <div key={i} className="flex flex-col items-center text-center p-4">
                    <PrecisionBadge label="Program Ready" className="mb-4 opacity-50" />
                    <div className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
                        {cap.value}
                    </div>
                    <div className="text-sm font-bold text-cyber-blue uppercase tracking-widest mb-1">
                        {cap.sub}
                    </div>
                    <div className="text-xs text-cyber-gray/60 font-mono">
                        {cap.label}
                    </div>
                </div>
            ))}
        </div>
    );
};
