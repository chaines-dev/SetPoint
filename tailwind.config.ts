import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                glass: {
                    DEFAULT: "rgba(255, 255, 255, 0.1)",
                    border: "rgba(255, 255, 255, 0.2)",
                    highlight: "rgba(255, 255, 255, 0.1)",
                    dark: "rgba(0, 0, 0, 0.2)",
                },
                navy: {
                    DEFAULT: "#0B1121", // Deep rich navy
                    950: "#02040a", // Almost black
                    900: "#0B1121", // Primary Dark Background
                    800: "#162032", // Secondary
                    700: "#1e2e48",
                    600: "#2a4065",
                    500: "#385586",
                },
                gold: {
                    DEFAULT: "#C5A059", // Muted Metallic Gold (Luxury)
                    light: "#E5D4B3",   // Champagne
                    dark: "#8C7030",    // Antique Bronze
                    dim: "rgba(197, 160, 89, 0.1)",
                },
                grey: {
                    50: "#f8fafc",
                    100: "#f1f5f9",
                    200: "#e2e8f0",
                    300: "#cbd5e1",
                    400: "#94a3b8",
                    500: "#64748b",
                    600: "#475569",
                    700: "#334155",
                    800: "#1e293b",
                    900: "#0f172a",
                },
                // Aliasing 'cyber' to navy/gold for backward compatibility during refactor
                cyber: {
                    black: "#0B1121", // Map to Navy 900
                    dim: "#162032",   // Map to Navy 800
                    gray: "#94a3b8",  // Map to Grey 400
                    blue: "#C5A059",  // Map to Luxury Muted Gold
                }
            },
            fontFamily: {
                sans: ["var(--font-inter)", "SF Pro Display", "system-ui", "sans-serif"],
            },
            boxShadow: {
                glass: "0 8px 32px 0 rgba(31, 38, 135, 0.07)",
            },
            animation: {
                "float": "float 8s ease-in-out infinite",
                "liquid": "liquid 10s ease-in-out infinite",
                "shimmer": "shimmer 2s linear infinite",
            },
            keyframes: {
                shimmer: {
                    "100%": { transform: "translateX(100%)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                liquid: {
                    "0%, 100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
                    "50%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
                },
            },
        },
    },
    plugins: [],
};
export default config;
