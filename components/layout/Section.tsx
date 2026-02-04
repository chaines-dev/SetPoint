import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
    children: ReactNode;
    className?: string;
    gridOverlay?: boolean;
}

export const Section = ({ children, className, gridOverlay = false }: SectionProps) => {
    return (
        <section className={cn("relative py-20 md:py-32 overflow-hidden", className)}>
            {gridOverlay && (
                <div className="absolute inset-0 z-0 grid-overlay opacity-20 pointer-events-none" />
            )}
            <div className="relative z-10 container mx-auto px-4">
                {children}
            </div>
        </section>
    );
};
