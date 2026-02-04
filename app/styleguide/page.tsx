import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { PrecisionBadge } from "@/components/ui/PrecisionBadge";
import { HUDConsoleLine } from "@/components/features/HUDConsoleLine";
import { Hammer, Shield } from "lucide-react";

export default function Styleguide() {
    return (
        <div className="bg-cyber-black min-h-screen text-white pt-20">
            <Section className="py-12">
                <h1 className="text-4xl font-bold mb-12">Styleguide</h1>

                <div className="space-y-12">
                    {/* Colors */}
                    <div>
                        <h2 className="text-xl font-mono text-cyber-blue mb-4">Colors</h2>
                        <div className="flex gap-4">
                            <div className="w-24 h-24 bg-cyber-black border border-white/20 grid place-items-center text-xs">Black</div>
                            <div className="w-24 h-24 bg-cyber-dark border border-white/20 grid place-items-center text-xs">Dark</div>
                            <div className="w-24 h-24 bg-cyber-gray border border-white/20 grid place-items-center text-xs text-black">Gray</div>
                            <div className="w-24 h-24 bg-cyber-blue border border-white/20 grid place-items-center text-xs text-black">Blue</div>
                        </div>
                    </div>

                    {/* Typography */}
                    <div>
                        <h2 className="text-xl font-mono text-cyber-blue mb-4">Typography</h2>
                        <div className="space-y-4">
                            <h1 className="text-6xl font-bold">Heading 1</h1>
                            <h2 className="text-4xl font-bold">Heading 2</h2>
                            <h3 className="text-2xl font-bold">Heading 3</h3>
                            <p className="text-base text-cyber-gray">Body text. Lorem ipsum dolor sit amet.</p>
                            <p className="font-mono text-sm text-cyber-blue">Mono text. System status.</p>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div>
                        <h2 className="text-xl font-mono text-cyber-blue mb-4">Buttons</h2>
                        <div className="flex gap-4">
                            <Button variant="primary">Primary Button</Button>
                            <Button variant="secondary">Secondary Button</Button>
                        </div>
                    </div>

                    {/* Badges */}
                    <div>
                        <h2 className="text-xl font-mono text-cyber-blue mb-4">Badges</h2>
                        <div className="flex gap-4">
                            <PrecisionBadge label="Standard Badge" />
                            <PrecisionBadge icon={Hammer} label="Icon Badge" />
                            <PrecisionBadge icon={Shield} label="Verified" className="border-green-500/50 text-green-400 bg-green-500/10" />
                        </div>
                    </div>

                    {/* Components */}
                    <div>
                        <h2 className="text-xl font-mono text-cyber-blue mb-4">Feature Components</h2>
                        <div className="border border-cyber-dim p-8">
                            <HUDConsoleLine lines={["Testing Component", "Cycle 1", "Cycle 2"]} />
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
