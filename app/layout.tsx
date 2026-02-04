import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { MouseLiveDetail } from "@/components/ui/MouseLiveDetail";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Modworks | Factory Precision. Delivered Onsite.",
    description: "Modworks is the site-execution partner for modular home manufacturers. We ensure that the precision achieved in the factory is delivered, protected, and repeated throughout site execution.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
            <body className={cn(
                inter.variable,
                jetbrainsMono.variable,
                "bg-navy-900 text-grey-50 min-h-screen font-sans overflow-x-hidden selection:bg-gold/30 selection:text-navy-900"
            )}>
                <MouseLiveDetail />
                <SmoothScroll />
                <Header />
                <main className="relative z-10 flex min-h-screen flex-col">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
