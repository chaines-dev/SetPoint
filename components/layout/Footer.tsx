import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const Footer = () => {
    return (
        <footer className="border-t border-navy-800 bg-navy-950 py-16">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="md:col-span-1">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-white uppercase">
                        Mod<span className="text-gold">works</span>
                    </Link>
                    <p className="mt-4 text-sm text-grey-400 max-w-xs leading-relaxed">
                        Factory Precision. Delivered Onsite.
                        <br />
                        The execution partner for modular manufacturers.
                    </p>
                </div>

                <div>
                    <h4 className="font-sans text-sm font-semibold text-white mb-6 uppercase tracking-wider">Company</h4>
                    <ul className="space-y-4 text-sm text-grey-400">
                        <li><Link href="/what-we-do" className="hover:text-gold hover:translate-x-1 transition-all inline-block duration-300">What We Do</Link></li>
                        <li><Link href="/who-we-serve" className="hover:text-gold hover:translate-x-1 transition-all inline-block duration-300">Who We Serve</Link></li>
                        <li><Link href="/how-it-works" className="hover:text-gold hover:translate-x-1 transition-all inline-block duration-300">How It Works</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-sans text-sm font-semibold text-white mb-6 uppercase tracking-wider">Legal</h4>
                    <ul className="space-y-4 text-sm text-grey-400">
                        <li><Link href="#" className="hover:text-gold hover:translate-x-1 transition-all inline-block duration-300">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:text-gold hover:translate-x-1 transition-all inline-block duration-300">Terms of Service</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-sans text-sm font-semibold text-white mb-6 uppercase tracking-wider">Ready to Scale?</h4>
                    <Button href="/contact" variant="secondary" className="w-full bg-gold text-navy-950 font-bold hover:bg-white transition-colors">
                        Book a Call
                    </Button>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-16 pt-8 border-t border-navy-900 text-center text-xs text-grey-600 font-sans">
                © {new Date().getFullYear()} Modworks. All rights reserved.
            </div>
        </footer>
    );
};
