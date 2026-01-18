import Section from "@/components/Section"
import Link from "next/link"

const timeline = [
    { title: "DISCOVER", desc: "Interviews, Audit, Pain Points, Opportunity Mapping." },
    { title: "DESIGN", desc: "Architecture, Wireframes, Integration Design, Specs." },
    { title: "BUILD", desc: "Agile Sprints, Updates, QA, Integrations." },
    { title: "OPTIMIZE", desc: "Monitoring, Feedback, Continuous Improvements, Scaling." }
]

const projectTimeline = [
    { phase: "Phase 1: Discovery", time: "Week 1-2" },
    { phase: "Phase 2: Design & Architect", time: "Week 3-4" },
    { phase: "Phase 3: Development", time: "Week 5-8" },
    { phase: "Phase 4: Launch & Opt", time: "Week 9+" },
]

export default function ProcessPage() {
    return (
        <main className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-black">
            <Section>
                <span className="text-neon text-sm tracking-[0.3em] font-medium mb-4 block">THE PROCESS</span>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 max-w-4xl">
                    A PROCESS BUILT FOR <br />
                    <span className="text-zinc-500">SPEED AND CLARITY.</span>
                </h1>
            </Section>

            <section className="container mx-auto px-6 mb-16 md:mb-32">
                <div className="grid md:grid-cols-4 gap-4">
                    {timeline.map((step, i) => (
                        <div key={i} className="relative h-[400px] border-l border-white/20 pl-8 py-8 flex flex-col justify-between group hover:border-neon transition-colors duration-500">
                            <span className="text-8xl font-black text-white/5 absolute -left-6 top-0 group-hover:text-neon/10 transition-colors">0{i + 1}</span>
                            <h3 className="text-3xl font-bold mt-12">{step.title}</h3>
                            <p className="text-zinc-400 font-medium leading-relaxed max-w-[200px]">{step.desc}</p>
                            <div className="w-full h-[1px] bg-white/10 mt-8 group-hover:bg-neon/50 transition-colors" />
                        </div>
                    ))}
                </div>
            </section>

            {/* Typical Timeline */}
            <Section className="bg-zinc-900/30 border-y border-white/5">
                <h3 className="text-2xl font-bold mb-12 text-center">TYPICAL PROJECT TIMELINE</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {projectTimeline.map((item, i) => (
                        <div key={i} className="bg-black border border-white/10 p-6 rounded-lg text-center">
                            <div className="text-neon font-bold text-sm mb-2">{item.time}</div>
                            <div className="text-zinc-400 text-sm">{item.phase}</div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center gap-6 mt-16">
                    <Link href="/work">
                        <button className="px-8 py-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all font-bold uppercase text-xs tracking-widest">View Case Studies</button>
                    </Link>
                    <Link href="/contact">
                        <button className="px-8 py-4 bg-neon text-black rounded-full hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all font-bold uppercase text-xs tracking-widest">Start Your Project</button>
                    </Link>
                </div>
            </Section>
        </main>
    )
}
