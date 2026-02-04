import React from "react";
import { cn } from "@/lib/utils";

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    intensity?: "low" | "medium" | "high";
}

export function LiquidGlass({ children, className, intensity = "medium", ...props }: LiquidGlassProps) {
    return (
        <div
            className={cn(
                "glass-card transition-all duration-300",
                intensity === "high" && "backdrop-blur-xl bg-white/40",
                intensity === "medium" && "backdrop-blur-md bg-white/25",
                intensity === "low" && "backdrop-blur-sm bg-white/10",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
