"use client";

import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { Check, Loader2 } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        email: "",
        message: ""
    });

    const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");

        try {
            const response = await fetch("https://formsubmit.co/ajax/andrew@skylinesolutions.ca", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                console.log("Form submitted successfully");
                setStatus("success");
            } else {
                console.error("Form submission failed");
                setStatus("idle"); // Reset to idle on error so user can retry
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setStatus("idle");
            alert("Something went wrong. Please try again.");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <Section className="py-32" gridOverlay>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
                        Let&apos;s Build.
                    </h1>
                    <p className="text-xl text-cyber-gray mb-12">
                        Ready to scale modular delivery without losing control? Reach out to our execution team.
                    </p>

                    <div className="space-y-8">
                        <div>
                            <h4 className="font-mono text-sm text-cyber-blue uppercase mb-2">What Happens Next</h4>
                            <ul className="space-y-4 text-cyber-gray">
                                <li className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded-full border border-cyber-dim grid place-items-center text-xs font-mono text-cyber-blue">1</span>
                                    We respond within 24 hours.
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded-full border border-cyber-dim grid place-items-center text-xs font-mono text-cyber-blue">2</span>
                                    Quick 20-min discovery call.
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded-full border border-cyber-dim grid place-items-center text-xs font-mono text-cyber-blue">3</span>
                                    Custom execution plan proposal.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="bg-cyber-dark border border-cyber-dim p-8 rounded-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-mono text-cyber-gray uppercase">Name</label>
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    type="text"
                                    disabled={status !== "idle"}
                                    className="w-full bg-cyber-black border border-cyber-dim p-3 text-white focus:border-cyber-blue outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-mono text-cyber-gray uppercase">Company</label>
                                <input
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    type="text"
                                    disabled={status !== "idle"}
                                    className="w-full bg-cyber-black border border-cyber-dim p-3 text-white focus:border-cyber-blue outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="Acme Modular"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-mono text-cyber-gray uppercase">Email</label>
                            <input
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                type="email"
                                disabled={status !== "idle"}
                                className="w-full bg-cyber-black border border-cyber-dim p-3 text-white focus:border-cyber-blue outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                placeholder="john@example.com"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-mono text-cyber-gray uppercase">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                disabled={status !== "idle"}
                                className="w-full bg-cyber-black border border-cyber-dim p-3 text-white focus:border-cyber-blue outline-none transition-colors h-32 disabled:opacity-50 disabled:cursor-not-allowed"
                                placeholder="Tell us about your project..."
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            className={`w-full font-bold transition-all duration-300 ${status === "success" ? "bg-green-500 hover:bg-green-600 text-white" : "bg-white text-navy-900 hover:bg-gold hover:text-navy-950"} disabled:opacity-100 disabled:cursor-default`}
                        >
                            {status === "submitting" ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="animate-spin w-5 h-5" />
                                    Sending...
                                </span>
                            ) : status === "success" ? (
                                <span className="flex items-center gap-2">
                                    <Check className="w-5 h-5" />
                                    Sent
                                </span>
                            ) : (
                                "Send Message"
                            )}
                        </Button>
                    </form>
                </div>
            </div>
        </Section>
    );
}
