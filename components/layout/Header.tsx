"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Home", href: "/" },
    { name: "What We Do", href: "/what-we-do" },
    { name: "Who We Serve", href: "/who-we-serve" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Contact", href: "/contact" },
];

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const { scrollY } = useScroll();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled ? "bg-navy-950/90 backdrop-blur-md border-b border-white/10" : "bg-transparent border-transparent"
            )}
        >
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <span className="text-2xl font-bold tracking-tighter text-white uppercase">
                        Mod<span className="text-gold">works</span>
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 relative group overflow-hidden",
                                pathname === item.href
                                    ? "bg-gold text-navy-950 shadow-[0_0_20px_rgba(255,215,0,0.4)] scale-105"
                                    : "bg-navy-800 text-grey-300 hover:bg-gold hover:text-navy-950 hover:shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:scale-105"
                            )}
                        >
                            <span className="relative z-10">{item.name}</span>
                            {/* Shine effect on hover */}
                            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <Button href="/contact" variant="primary" className="hidden md:inline-flex px-6 py-2 bg-white text-navy-900 hover:bg-gold hover:text-navy-950 border-none shadow-lg hover:shadow-xl transition-all font-bold">
                        Book a Call
                    </Button>
                </div>
            </div>
        </motion.header>
    );
};
