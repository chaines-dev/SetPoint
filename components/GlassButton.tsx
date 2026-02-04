import React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    href?: string;
    variant?: "primary" | "secondary";
    children: React.ReactNode;
}

export function GlassButton({ href, className, variant = "primary", children, ...props }: GlassButtonProps) {
    const baseStyles = "glass-button px-8 py-4 rounded-full font-medium text-lg tracking-wide inline-flex items-center justify-center gap-2";
    const variantStyles = {
        primary: "text-blue-500 hover:text-blue-600 bg-white/40 border-white/60",
        secondary: "text-gray-600 hover:text-gray-900 bg-white/20 border-white/40",
    };

    if (href) {
        return (
            <Link href={href} className={cn(baseStyles, variantStyles[variant], className)}>
                {children}
            </Link>
        );
    }

    return (
        <button className={cn(baseStyles, variantStyles[variant], className)} {...props}>
            {children}
        </button>
    );
}
