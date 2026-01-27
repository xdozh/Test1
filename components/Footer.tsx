import Link from "next/link"

const footerLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Process", href: "/process" },
    { name: "Work", href: "/work" },
    { name: "About", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" }
]

export default function Footer() {
    return (
        <footer className="relative w-full py-24 bg-black border-t border-white/10 overflow-hidden">
            <div className="container mx-auto px-6 flex flex-col items-center text-center z-10 relative">

                {/* Main Footer Line */}
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-12 max-w-4xl leading-tight">
                    <span className="text-white">New-gen digital transformers </span>
                    <span className="text-zinc-500">building the future.</span>
                </h2>

                {/* Links */}
                <nav className="flex flex-wrap justify-center gap-6 md:gap-12 mb-16">
                    {footerLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-zinc-400 uppercase tracking-widest text-sm md:text-base font-medium hover:text-neon hover:scale-110 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(204,255,0,0.8)]"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Contact Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 w-full max-w-5xl mb-16 border-t border-white/5 pt-16">
                    <div className="flex flex-col gap-4 text-left items-center md:items-start">
                        <h4 className="text-neon text-xs tracking-[0.2em] font-bold">PHONE</h4>
                        <div className="flex flex-col gap-2 text-sm text-zinc-400">
                            <a href="tel:+971564558911" className="hover:text-white transition-colors">+971 56 45 58911</a>
                            <a href="tel:+971542183908" className="hover:text-white transition-colors">+971 54 218 3908</a>
                            <a href="tel:+971569830901" className="hover:text-white transition-colors">+971 56 983 0901</a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 text-left items-center md:items-start">
                        <h4 className="text-neon text-xs tracking-[0.2em] font-bold">EMAIL</h4>
                        <div className="flex flex-col gap-2 text-sm text-zinc-400">
                            <a href="mailto:Sales@theballers.xyz" className="hover:text-white transition-colors">Sales@theballers.xyz</a>
                            <a href="mailto:Support@theballers.xyz" className="hover:text-white transition-colors">Support@theballers.xyz</a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 text-left items-center md:items-start">
                        <h4 className="text-neon text-xs tracking-[0.2em] font-bold">ADDRESS</h4>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                            905F, Ibn Battuta Gate Building Office Complex, Jebel Ali, Dubai, UAE
                        </p>
                    </div>
                </div>

                {/* Copyright / Extra Info */}
                <div className="text-zinc-600 text-xs uppercase tracking-widest mt-12">
                    © {new Date().getFullYear()} The Ballers. All Rights Reserved.
                </div>
            </div>

            {/* Ambient Background Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-neon opacity-5 blur-[120px] pointer-events-none rounded-full" />
        </footer>
    )
}
