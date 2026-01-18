import Section from "@/components/Section"
import Founders from "@/components/Founders"
import Link from "next/link"

export default function AboutPage() {
    return (
        <main className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-black">
            <Section className="border-b border-white/10">
                <span className="text-neon text-sm tracking-[0.3em] font-medium mb-4 block">BALLERS</span>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 max-w-5xl">
                    YOUR NEW-GEN <br />
                    <span className="text-zinc-500">DIGITAL PARTNERS.</span>
                </h1>
                <p className="text-xl text-zinc-300 max-w-2xl leading-relaxed">
                    We believe businesses are drowning in manual work. Ballers builds the systems that let you punch above your weight.
                </p>
            </Section>

            <section className="grid md:grid-cols-2 min-h-[60vh]">
                <div className="bg-zinc-950 p-8 md:p-24 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
                    <span className="text-neon text-sm tracking-[0.3em] font-medium mb-8 block">WHAT WE BELIEVE</span>
                    <ul className="space-y-8">
                        {[
                            "Automation-first operations.",
                            "Design that feels as good as it looks.",
                            "Full-stack thinking.",
                            "Fast, iterative shipping."
                        ].map((item, i) => (
                            <li key={i} className="text-2xl md:text-3xl font-bold text-white leading-tight">
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-black p-8 md:p-24 flex flex-col justify-center">
                    <span className="text-neon text-sm tracking-[0.3em] font-medium mb-8 block">WHO WE WORK BEST WITH</span>
                    <div className="space-y-12">
                        <div>
                            <h3 className="text-white font-bold text-xl mb-2">Founders & Operators</h3>
                            <p className="text-zinc-500">Visionaries who need a technical partner to execute.</p>
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-xl mb-2">Agencies</h3>
                            <p className="text-zinc-500">Creative teams needing robust dev & automation wings.</p>
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-xl mb-2">Growing Teams</h3>
                            <p className="text-zinc-500">Companies scaling fast that need to automate chaos.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Founders />

            <Section className="py-24 flex justify-center">
                <div className="flex justify-center w-full">
                    <Link href="/contact">
                        <button className="px-10 py-5 bg-white text-black text-lg rounded-full hover:bg-neon hover:text-black transition-all duration-300 font-bold tracking-wider">
                            LET'S WORK TOGETHER
                        </button>
                    </Link>
                </div>
            </Section>
        </main>
    )
}
