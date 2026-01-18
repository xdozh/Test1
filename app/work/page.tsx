"use client"

import { useState } from "react"
import Section from "@/components/Section"
import ProjectCard from "@/components/ProjectCard"
import Link from "next/link"
import { cn } from "@/lib/utils"

const projects = [
    {
        title: "Real Estate Lead Automation",
        category: "Automation",
        tags: ["Automation", "WhatsApp", "CRM"],
        metrics: ["24/7 Lead Capture", "78% Faster Response", "3x Appointments"],
        client: "Sunset"
    },
    {
        title: "Agency Client Portal",
        category: "Web App",
        tags: ["Full-Stack", "Dashboard", "Integration"],
        metrics: ["Custom Portal", "Automated Invoicing", "+45% Client Satisfaction"],
        client: "PSSTECH"
    },/*
    {
        title: "E-commerce Platform",
        category: "E-commerce",
        tags: ["E-commerce", "Frontend", "Automation"],
        metrics: ["2s Load Time", "Automated Orders", "+156% Conversion"],
        client: "Unilever"
    },*/
    {
        title: "SaaS Onboarding Flow",
        category: "Web App",
        tags: ["Automation", "Email", "Web App"],
        metrics: ["Personalized Flow", "64% Fewer Tickets", "Real-time Tracking"],
        client: "Archroma"
    },
    {
        title: "Healthcare Appointment System",
        category: "Automation",
        tags: ["Automation", "SMS", "Integration"],
        metrics: ["Auto Reminders", "82% Fewer No-shows", "HIPAA Compliant"],
        client: "Yatharth"
    },
    {
        title: "Marketing Campaign Dashboard",
        category: "Dashboard",
        tags: ["Dashboard", "Analytics", "Integration"],
        metrics: ["Live Attribution", "Auto Reporting", "Actionable Insights"],
        client: "XSInfosol"
    }
]

const filters = ["All", "Automation", "Web App", "E-commerce", "Dashboard"]

export default function WorkPage() {
    const [activeFilter, setActiveFilter] = useState("All")

    const filteredProjects = activeFilter === "All"
        ? projects
        : projects.filter(p => p.category === activeFilter)

    return (
        <main className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-black">
            <Section className="border-b border-white/10">
                <span className="text-neon text-sm tracking-[0.3em] font-medium mb-4 block">WORK</span>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-12 max-w-4xl">
                    SELECTED <br />
                    <span className="text-zinc-500">REAL RESULTS.</span>
                </h1>

                {/* Filter Bar */}
                <div className="flex flex-wrap gap-4 mb-2">
                    {filters.map(filter => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={cn(
                                "px-6 py-2 rounded-full border text-sm uppercase tracking-wider transition-all duration-300",
                                activeFilter === filter
                                    ? "bg-neon text-black border-neon font-bold"
                                    : "border-white/20 text-zinc-400 hover:border-white hover:text-white"
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </Section>

            <section className="container mx-auto px-6">
                <div className="flex flex-col">
                    {filteredProjects.map((project, i) => (
                        <ProjectCard
                            key={i}
                            title={project.title}
                            tags={project.tags}
                            metrics={project.metrics}
                            client={project.client}
                        />
                    ))}
                </div>
            </section>

            <Section className="py-24 flex justify-center border-t border-white/10 mt-12 bg-zinc-950/50">
                <div className="text-center">
                    <h3 className="text-2xl font-bold mb-6">Want something like this for your business?</h3>
                    <Link href="/contact">
                        <button className="px-10 py-5 bg-white text-black text-lg rounded-full hover:bg-neon hover:text-black transition-all duration-300 font-bold tracking-wider">
                            START PROJECT
                        </button>
                    </Link>
                </div>
            </Section>
        </main>
    )
}
