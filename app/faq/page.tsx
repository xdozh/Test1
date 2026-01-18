import Section from "@/components/Section"
import Link from "next/link"

const faqs = [
    { q: "What tools and platforms do you work with?", a: "We specialize in the Next.js ecosystem for web (React, Node, Postgres) and utilize Make.com, HubSpot, and Zapier for robust automation workflows." },
    { q: "Can you integrate with our existing CRM?", a: "Yes. Whether you use HubSpot, Salesforce, or Pipedrive, we can build custom 2-way syncs and automation layers on top of your current stack." },
    { q: "Do you only work on full-stack projects?", a: "We prefer end-to-end ownership to guarantee results, but we also partner with design agencies solely for the development and automation phase." },
    { q: "How long does a typical project take?", a: "Most full builds take 4-6 weeks. Automation-only projects can be shipped in 1-2 weeks depending on complexity." },
    { q: "Do you offer ongoing support or retainers?", a: "Absolutely. We offer growth retainers to continuously optimize your automations and website performance post-launch." },
    { q: "Can you work with our existing website?", a: "If it's a modern stack (React/Next.js/Shopify), yes. If it's legacy Wordpress or Wix, we usually recommend a rebuild for performance." },
    { q: "What’s your pricing model?", a: "We work on a project basis for builds and retainer basis for ongoing growth/automation support. Strategy calls are free." },
    { q: "Do you sign NDAs?", a: "Yes, standard practice for all our agency and enterprise partners." },
]

export default function FAQPage() {
    return (
        <main className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-black">
            <Section className="max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-16 text-center">
                    COMMON <span className="text-zinc-500">QUESTIONS.</span>
                </h1>

                <div className="space-y-4">
                    {faqs.map((item, i) => (
                        <details key={i} className="group border border-white/10 rounded-xl bg-white/[0.02] p-6 cursor-pointer open:bg-white/[0.05] transition-colors">
                            <summary className="flex justify-between items-center text-lg md:text-xl font-bold list-none outline-none group-hover:text-neon transition-colors">
                                <span>{item.q}</span>
                                <span className="text-zinc-500 group-open:rotate-45 transition-transform duration-300 text-2xl">+</span>
                            </summary>
                            <p className="mt-4 text-zinc-400 leading-relaxed pr-8 border-t border-white/5 pt-4">
                                {item.a}
                            </p>
                        </details>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-zinc-500 mb-6">Still have questions?</p>
                    <Link href="/contact">
                        <button className="text-white border-b border-neon pb-1 hover:text-neon transition-colors tracking-widest text-sm uppercase font-bold">Get In Touch</button>
                    </Link>
                </div>
            </Section>
        </main>
    )
}
