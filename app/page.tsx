import Link from "next/link";
export const dynamic = 'force-dynamic';
import Hero from "@/components/Hero";
import fs from "fs";
import path from "path";
import Section from "@/components/Section";
import StatCard from "@/components/StatCard";
import FeaturedProjectCard from "@/components/FeaturedProjectCard";
import { ArrowRight } from "lucide-react";

export default function Home() {
    const clientsDir = path.join(process.cwd(), "public/clients");
    const logos = fs.readdirSync(clientsDir)
        .filter(file => /\.(png|jpe?g|svg)$/.test(file))
        .map(file => `/clients/${file}`);

    return (
        <main className="flex flex-col w-full min-h-screen bg-black">
            <Hero logos={logos} />

            {/* Services Summary */}
            <Section id="services" className="border-t border-white/5 bg-zinc-950/50">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                    <div>
                        <span className="text-neon text-sm tracking-[0.3em] font-medium mb-4 block">WHAT WE DO</span>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
                            ELEVATE YOUR <br />
                            <span className="text-neon">BUSINESS.</span>
                        </h2>
                        <p className="text-zinc-400 text-lg leading-relaxed max-w-md mb-8">
                            We are your new-gen digital transformation partner. From WhatsApp automation to full-stack web experiences, we build systems that scale.
                        </p>

                        <div className="flex gap-6">
                            <Link href="/services">
                                <button className="text-white border-b border-neon pb-1 hover:text-neon transition-colors tracking-widest text-sm uppercase font-bold">View Services</button>
                            </Link>
                            <Link href="/process">
                                <button className="text-zinc-500 hover:text-white transition-colors tracking-widest text-sm uppercase font-bold">Our Process</button>
                            </Link>
                        </div>
                    </div>

                    <div className="grid gap-4">
                        {['Automation Systems', 'Web Development', 'Digital Consulting'].map((service, i) => (
                            <Link key={i} href="/services" className="block group p-6 border border-white/10 bg-white/5 rounded-xl hover:border-neon/30 transition-all cursor-pointer">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-xl font-bold group-hover:text-neon transition-colors">{service}</h3>
                                    <span className="text-zinc-500 group-hover:text-white transition-colors">→</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Featured Work Grid */}
            <Section className="bg-black py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 relative z-10">
                    <div>
                        <span className="text-neon text-sm tracking-[0.3em] font-medium mb-4 block">FEATURED WORK</span>
                        <h2 className="text-4xl md:text-[64px] font-bold tracking-tighter leading-[1.1] text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                            Featured Work that <br />
                            Results that Matter
                        </h2>
                    </div>

                    <Link href="/work">
                        <button className="group relative px-8 py-4 bg-transparent border border-white/20 rounded-full text-white text-sm font-bold uppercase tracking-widest overflow-hidden transition-all hover:border-neon hover:text-black">
                            <span className="relative z-10 flex items-center gap-2">
                                View All Projects
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-neon transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    <FeaturedProjectCard
                        title="Real Estate Lead Automation"
                        client="Sunset"
                        image="/clients/Sunset.png"
                        metrics={["70% Faster Appointments", "24h Lead Capture"]}
                        link="/work"
                        delay={0}
                    />
                    <FeaturedProjectCard
                        title="Agency Client Portal"
                        client="PSSTECH"
                        image="/clients/PSSTec.png"
                        metrics={["Automated Invoicing", "+45% Client Speed"]}
                        link="/work"
                        delay={0.15}
                    />
                    <FeaturedProjectCard
                        title="Marketing Automation"
                        client="XSInfosol"
                        image="/clients/XSInfosol.png"
                        metrics={["+156% Conversion", "2s Load Time"]}
                        link="/work"
                        delay={0.3}
                    />
                </div>
            </Section>

            {/* CTA Section */}
            <Section id="contact" fullScreen className="bg-zinc-950 flex items-center justify-center border-t border-white/10">
                <div className="text-center">
                    <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 leading-tight">
                        READY TO TURN YOUR <br />
                        OPERATIONS INTO <br />
                        <span className="text-neon">AUTOPILOT?</span>
                    </h2>
                    <Link href="https://calendly.com/theballersae/30min" target="_blank">
                        <button className="px-10 py-5 bg-neon text-black text-lg rounded-full hover:scale-105 transition-transform duration-300 font-bold tracking-wider hover:shadow-[0_0_40px_rgba(204,255,0,0.5)]">
                            BOOK STRATEGY CALL
                        </button>
                    </Link>
                </div>
            </Section>

        </main>
    );
}
