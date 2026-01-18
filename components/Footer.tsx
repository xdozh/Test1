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
