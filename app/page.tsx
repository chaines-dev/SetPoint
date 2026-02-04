import { LiquidGlass } from "@/components/LiquidGlass";
import { AnimatedGallery } from "@/components/AnimatedGallery";
import { SimpleHero } from "@/components/SimpleHero";
import { OurClients } from "@/components/features/OurClients";

export default function Home() {
    return (
        <main className="min-h-screen bg-navy-950 selection:bg-gold/30 selection:text-white relative font-sans">
            {/* Simple Hero Section */}
            <SimpleHero />

            {/* What Is Modworks */}
            <section className="py-24 relative overflow-hidden bg-navy-900 border-b border-white/5">
                <div className="absolute inset-0 z-0 opacity-5 pointer-events-none bg-[url('/grid.svg')] bg-[length:40px_40px]" />
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center md:text-left md:flex md:gap-12 md:items-start">
                        <div className="md:w-1/3 mb-8 md:mb-0">
                            <h2 className="text-4xl text-white font-bold tracking-tight">What Is <span className="text-gold">Modworks</span></h2>
                            <div className="h-1 w-20 bg-gold mt-4 rounded-full"></div>
                        </div>
                        <div className="md:w-2/3">
                            <p className="text-xl text-grey-300 leading-relaxed font-light">
                                Modworks specializes in the site installation of modular buildings.
                                <br /><br />
                                We act as a crucial partner from the initial stages, managing everything from logistics and foundations to the final set. Our comprehensive process is designed for efficiency, ensuring every module is installed with factory-level precision and strict safety standards.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Modworks Commitment */}
            <section className="py-24 bg-navy-900 relative">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-16">The Modworks Commitment</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {[
                            { title: "One System", icon: "❖" },
                            { title: "One Standard", icon: "⚖" },
                            { title: "One Accountable Partner", icon: "🤝" }
                        ].map((item, i) => (
                            <div key={i} className="bg-navy-800/50 p-10 rounded-2xl border border-white/5 hover:border-gold/30 transition-all hover:-translate-y-2 group">
                                <div className="text-4xl text-gold mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-3xl mx-auto bg-gradient-to-br from-navy-800 to-navy-900 p-10 rounded-3xl border border-gold/20 shadow-2xl shadow-black/50">
                        <p className="text-2xl text-white font-light leading-relaxed">
                            Modworks is committed to ensuring that every modular home reaches completion with the same level of precision it was built with—<span className="text-gold font-bold">every time.</span>
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Clients Section */}
            <OurClients />

            {/* Gallery Section */}
            <section className="bg-navy-950 relative py-20 border-t border-white/5">
                <AnimatedGallery />
            </section>


        </main>
    );
}
