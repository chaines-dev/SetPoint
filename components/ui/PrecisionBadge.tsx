import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface PrecisionBadgeProps {
    icon?: LucideIcon;
    label: string;
    className?: string;
}

export const PrecisionBadge = ({ icon: Icon, label, className }: PrecisionBadgeProps) => {
    return (
        <div className={cn(
            "inline-flex items-center gap-2 px-3 py-1.5 border border-white/20 bg-white/5 rounded-full backdrop-blur-sm",
            className
        )}>
            {Icon && <Icon className="w-3.5 h-3.5 text-white" />}
            <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
                {label}
            </span>
        </div>
    );
};
