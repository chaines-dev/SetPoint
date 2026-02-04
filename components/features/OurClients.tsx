import Image from "next/image";
import Link from "next/link";

export const OurClients = () => {
    return (
        <section className="py-24 bg-navy-950 relative border-t border-white/5">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-white mb-12 text-center">Our Clients</h2>

                <div className="flex justify-center max-w-4xl mx-auto">
                    {/* Client Box 1 - Royal Homes */}
                    <Link
                        href="https://www.royalhomes.com/"
                        target="_blank"
                        className="aspect-video w-full md:w-2/3 rounded-xl border-2 border-gold shadow-[0_0_15px_rgba(197,160,89,0.3)] bg-white relative overflow-hidden group block"
                    >
                        <Image
                            src="/images/royal-homes-logo.png"
                            alt="Royal Homes"
                            fill
                            className="object-contain p-8 transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                </div>
            </div>
        </section>
    );
};
