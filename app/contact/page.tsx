"use client"

import Section from "@/components/Section"
import { useState } from 'react';

export default function ContactPage() {
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget; // Capture form reference immediately

        setLoading(true);
        setResult("Sending...");

        const formData = new FormData(form);
        formData.append("access_key", "8e11d835-9a9d-4ef0-a48a-a8a8772839d4"); // Your key here

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            if (data.success) {
                setResult("Inquiry sent! We'll reply within 24h.");
                form.reset(); // Safe to reuse form reference here
            } else {
                setResult("Error—try again or email directly.");
            }
        } catch (error) {
            setResult("Network error—check connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-black">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8 md:gap-16">
                <div>
                    <span className="text-neon text-sm tracking-[0.3em] font-medium mb-4 block">CONTACT US</span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                        TELL US ABOUT <br />
                        <span className="text-zinc-500">YOUR FUNNEL.</span>
                    </h1>
                    <p className="text-xl text-zinc-400 max-w-md leading-relaxed mb-12">
                        We’ll show you where automation and a better website can change the game.
                    </p>

                    <div className="space-y-8 text-zinc-400">
                        <div className="space-y-2">
                            <p className="text-neon text-xs tracking-widest font-bold">PHONE</p>
                            <p className="text-sm hover:text-white transition-colors">+971 56 45 58911</p>
                            <p className="text-sm hover:text-white transition-colors">+971 54 218 3908</p>
                            <p className="text-sm hover:text-white transition-colors">+971 56 983 0901</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-neon text-xs tracking-widest font-bold">EMAIL</p>
                            <p className="text-sm hover:text-white transition-colors">Sales@theballers.xyz</p>
                            <p className="text-sm hover:text-white transition-colors">Support@theballers.xyz</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-neon text-xs tracking-widest font-bold">ADDRESS</p>
                            <p className="text-sm">905F, Ibn Battuta Gate Building Office Complex,<br />Jebel Ali, Dubai, UAE</p>
                        </div>
                    </div>
                </div>

                <form onSubmit={onSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-zinc-500">Name</label>
                            <input
                                required
                                type="text"
                                name="name"
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-neon text-white"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-zinc-500">Email</label>
                            <input
                                required
                                type="email"
                                name="email"
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-neon text-white"
                                placeholder="john@company.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-zinc-500">Role & Company</label>
                        <input
                            name="role_company"
                            type="text"
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-neon text-white"
                            placeholder="CEO at Acme Inc"
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-zinc-500">Project Type</label>
                            <select
                                name="project_type"
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-neon text-white appearance-none"
                            >
                                <option>Web Development</option>
                                <option>Automation System</option>
                                <option>Full Transformation</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-zinc-500">Budget Range</label>
                            <select
                                name="budget_range"
                                className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-neon text-white appearance-none"
                            >
                                <option>$5k - $10k</option>
                                <option>$10k - $25k</option>
                                <option>$25k - $50k</option>
                                <option>$50k+</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-zinc-500">Message</label>
                        <textarea
                            required
                            name="message"
                            rows={4}
                            className="w-full bg-white/5 border border-white/10 p-4 rounded-lg focus:outline-none focus:border-neon text-white"
                            placeholder="Tell us about your project..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-5 bg-neon text-black font-bold text-lg uppercase tracking-widest rounded-lg hover:shadow-[0_0_30px_rgba(204,255,0,0.6)] transition-all disabled:opacity-50"
                    >
                        {loading ? "Sending..." : "Submit Inquiry"}
                    </button>

                    {result && (
                        <p className={`text-sm ${result.includes("Success") || result.includes("sent") ? "text-neon" : "text-red-400"}`}>
                            {result}
                        </p>
                    )}
                </form>
            </div>
        </main>
    )
}
