"use client"

import Section from "@/components/Section"
import ServiceCard from "@/components/ServiceCard"
import Link from "next/link"
import { motion } from "framer-motion"
import { Settings, Code, Lightbulb, CheckCircle2, ArrowRight } from "lucide-react"

const SERVICES = [
    {
        title: "Automation Systems",
        icon: <Settings size={32} />,
        description: "Workflows that scale your ops without adding headcount.",
        bullets: [
            { icon: <CheckCircle2 size={16} />, text: "WhatsApp Lead Qualification" },
            { icon: <CheckCircle2 size={16} />, text: "CRM Workflows (HubSpot/Salesforce)" },
            { icon: <CheckCircle2 size={16} />, text: "Smart Lead Routing" },
            { icon: <CheckCircle2 size={16} />, text: "Internal Data Sync" }
        ],
        processSteps: [
            { step: 1, title: "Process Audit" },
            { step: 2, title: "Bottleneck ID" },
            { step: 3, title: "Workflow Map" },
            { step: 4, title: "Implementation" },
            { step: 5, title: "Team Training" }
        ]
    },
    {
        title: "Web Development",
        icon: <Code size={32} />,
        description: "Pixel-perfect, high-performance digital experiences.",
        bullets: [
            { icon: <CheckCircle2 size={16} />, text: "Next.js / React Web Apps" },
            { icon: <CheckCircle2 size={16} />, text: "Headless CMS (Sanity/Shopify)" },
            { icon: <CheckCircle2 size={16} />, text: "3D / WebGL Interaction" },
            { icon: <CheckCircle2 size={16} />, text: "Performance Optimization" }
        ],
        processSteps: [
            { step: 1, title: "Systems Map" },
            { step: 2, title: "Tech Evaluation" },
            { step: 3, title: "Roadmap" },
            { step: 4, title: "Build & Ship" },
            { step: 5, title: "Handover" }
        ]
    },
    {
        title: "Digital Consulting",
        icon: <Lightbulb size={32} />,
        description: "Strategy & architecture before a single line of code.",
        bullets: [
            { icon: <CheckCircle2 size={16} />, text: "Technical Architecture" },
            { icon: <CheckCircle2 size={16} />, text: "Vendor Selection" },
            { icon: <CheckCircle2 size={16} />, text: "Digital Transformation Roadmap" },
            { icon: <CheckCircle2 size={16} />, text: "CTO-as-a-Service" }
        ],
        processSteps: [
            { step: 1, title: "Discovery Workshop" },
            { step: 2, title: "Gap Analysis" },
            { step: 3, title: "Strategy Deck" },
            { step: 4, title: "Execution Plan" },
            { step: 5, title: "Review" }
        ]
    }
]

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-black pt-32 pb-16">
            {/* Narrative Hero */}
            <Section className="border-b border-white/10 pb-16 pt-24 min-h-[60vh] flex flex-col justify-center">
                <div className="max-w-6xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-neon text-sm tracking-[0.3em] font-medium mb-6 block">OUR EXPERTISE</span>
                        <h1 className="text-6xl md:text-[64px] font-bold tracking-tighter mb-4 leading-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                            Architecture first. <br />
                            <span className="text-zinc-500">Code second.</span>
                        </h1>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/5">
                        {[
                            { title: "Automation", tag: "Scale Ops", benefit: "Zero Headcount Growth" },
                            { title: "Development", tag: "Build Future", benefit: "High-Performance Systems" },
                            { title: "Consulting", tag: "Clear Vision", benefit: "Strategic Roadmap" }
                        ].map((pillar, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + (i * 0.1), duration: 0.5 }}
                                className="group flex flex-col p-6 -ml-6 rounded-xl hover:bg-white/5 transition-all duration-300 cursor-default"
                            >
                                <span className="text-neon text-sm tracking-widest uppercase mb-2 font-bold group-hover:drop-shadow-[0_0_8px_rgba(204,255,0,0.5)] transition-all">
                                    {pillar.title}
                                </span>
                                <span className="text-white text-3xl font-black uppercase tracking-tight group-hover:scale-105 origin-left transition-transform duration-300">
                                    {pillar.tag}
                                </span>
                                <span className="text-zinc-400 text-sm mt-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 font-medium">
                                    {pillar.benefit}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Services Grid */}
            <Section className="py-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
                    {SERVICES.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="h-full"
                        >
                            <ServiceCard {...service} className="h-full min-h-[500px]" />
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* CTA Section */}
            <Section className="bg-black py-20 flex flex-col justify-center items-center text-center border-t border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-neon/5 pointer-events-none" />

                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-12 relative z-10">
                    Which pillar fits your <br />
                    <span className="text-neon">transformation?</span>
                </h2>

                <div className="flex flex-col md:flex-row gap-6 relative z-10 items-center justify-center">
                    <Link href="/contact?type=audit">
                        <button className="group px-8 py-5 bg-white/5 border border-white/20 text-white text-lg rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-300 font-bold tracking-wider flex items-center gap-3">
                            Audit My Systems
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                    <Link href="https://calendly.com/theballersae/30min" target="_blank" className="w-full md:w-auto">
                        <button className="w-full md:w-auto px-10 py-5 bg-neon text-black text-lg rounded-full hover:scale-105 transition-transform duration-300 font-bold tracking-wider hover:shadow-[0_0_40px_rgba(204,255,0,0.5)] flex items-center justify-center gap-2">
                            Book Discovery <ArrowRight className="w-5 h-5" />
                        </button>
                    </Link>
                </div>
            </Section>
        </main>
    )
}
