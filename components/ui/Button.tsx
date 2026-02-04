"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ButtonProps {
    children: ReactNode;
    variant?: "primary" | "secondary";
    className?: string;
    href?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
}

const MotionLink = motion(Link);

export const Button = ({
    children,
    variant = "primary",
    className,
    href,
    onClick,
    type = "button",
}: ButtonProps) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        const centerX = width / 2;
        const centerY = height / 2;

        mouseX.set(x - centerX);
        mouseY.set(y - centerY);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const content = (
        <>
            <span className="relative z-10 flex items-center justify-center gap-2">
                {children}
            </span>
            {variant === "primary" && (
                <motion.div
                    className="absolute inset-0 z-0 bg-gray-200 opacity-0 transition-opacity duration-300 group-hover:opacity-30"
                />
            )}
            {variant === "secondary" && (
                <div className="absolute inset-0 z-0 bg-white/5 opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
            )}
        </>
    );

    const baseStyles = cn(
        "relative group overflow-hidden px-8 py-4 font-sans text-sm font-semibold tracking-wide rounded-full border border-transparent",
        variant === "primary"
            ? "bg-white text-black shadow-lg"
            : "glass-panel text-white hover:bg-glass-highlight hover:border-white/30",
        className
    );

    const animationProps = {
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.95 },
        transition: { type: "spring", stiffness: 400, damping: 17 }
    };

    if (href) {
        return (
            <MotionLink
                href={href}
                className={baseStyles}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                {...animationProps}
            >
                {content}
            </MotionLink>
        );
    }

    return (
        <motion.button
            className={baseStyles}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            type={type}
            {...animationProps}
        >
            {content}
        </motion.button>
    );
};
