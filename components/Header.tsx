"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Process", href: "/process" },
    { name: "Work", href: "/work" },
    { name: "Company", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
]

export default function Header() {
    const pathname = usePathname()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={cn(
                "fixed top-0 left-0 w-full z-50 px-6 flex justify-between items-center pointer-events-none transition-all duration-300",
                isScrolled
                    ? "bg-black/80 backdrop-blur-md py-4 border-b border-white/10"
                    : "mix-blend-difference py-6"
            )}
        >
            <div className="pointer-events-auto">
                <Link href="/">
                    <span className="font-bold text-xl tracking-tighter text-neon font-[family-name:var(--font-geist-mono)]">THE BALLERS</span>
                </Link>
            </div>

            <nav className="hidden md:flex gap-1 pointer-events-auto bg-black/50 backdrop-blur-md px-2 py-2 rounded-full border border-white/10">
                {navLinks.map((link) => {
                    const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))

                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "px-5 py-2 text-xs uppercase tracking-widest rounded-full transition-all duration-300 font-medium",
                                isActive
                                    ? "bg-neon text-black font-bold shadow-[0_0_20px_rgba(204,255,0,0.4)]"
                                    : "text-gray-400 hover:text-white hover:bg-white/10"
                            )}
                        >
                            {link.name}
                        </Link>
                    )
                })}
            </nav>

            <div className="pointer-events-auto hidden md:block">
                <Link href="https://calendly.com/theballersae/30min" target="_blank">
                    <button className="bg-neon text-black px-6 py-2.5 rounded-full font-bold text-sm tracking-wide hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all transform hover:scale-105">
                        Book Strategy Call
                    </button>
                </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden pointer-events-auto z-50">
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="group relative flex flex-col items-center justify-center w-12 h-12 rounded-full border border-white/10 bg-black/50 backdrop-blur-md"
                >
                    <div className={cn("w-6 h-[2px] bg-white transition-all duration-300 mb-1", isMobileMenuOpen ? "rotate-45 translate-y-[3px] bg-neon" : "")} />
                    <div className={cn("w-6 h-[2px] bg-white transition-all duration-300 mt-1", isMobileMenuOpen ? "-rotate-45 -translate-y-[3px] bg-neon" : "")} />
                </button>
            </div>

            {/* Mobile Menu Portal */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <MobileMenu navLinks={navLinks} closeMenu={() => setIsMobileMenuOpen(false)} />
                )}
            </AnimatePresence>
        </header>
    )
}

function MobileMenu({ navLinks, closeMenu }: { navLinks: { name: string; href: string }[]; closeMenu: () => void }) {
    useEffect(() => {
        document.body.style.overflow = "hidden"
        return () => {
            document.body.style.overflow = ""
        }
    }, [])

    const { createPortal } = require("react-dom")

    return createPortal(
        <>
            {/* Backdrop Overlay - Lower Z-index */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeMenu}
                className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[9998] pointer-events-auto transition-opacity duration-200"
            />

            {/* Menu Panel - Higher Z-index */}
            <motion.div
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="fixed inset-y-0 right-0 w-full md:max-w-sm bg-zinc-950/90 backdrop-blur-2xl z-[9999] border-l border-white/10 shadow-2xl flex flex-col pt-[max(24px,env(safe-area-inset-top))] pb-[max(24px,env(safe-area-inset-bottom))] pointer-events-auto"
            >
                {/* Close Button Area */}
                <div className="flex justify-end p-6">
                    {/* Hamburger is controlled by parent, but we can add an explicit close or just use overlay tap. 
                       Actually, the specific requirement "Hamburger toggles to X" means the main button handles it. 
                       But since we are covering the main button with the overlay (z-9998 > header z-50), we need a close button HERE inside the portal.
                   */}
                    <button
                        onClick={closeMenu}
                        className="w-12 h-12 flex flex-col items-center justify-center rounded-full border border-white/10 bg-black/50"
                    >
                        <div className="w-6 h-[2px] bg-neon rotate-45 translate-y-[0px]" />
                        <div className="w-6 h-[2px] bg-neon -rotate-45 -translate-y-[2px]" />
                    </button>
                </div>

                {/* Navigation Items */}
                <nav className="flex-1 flex flex-col items-center justify-center gap-8 mb-12">
                    {navLinks.map((link, i) => (
                        <motion.div
                            key={link.name}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.1 }}
                        >
                            <Link
                                href={link.href}
                                onClick={closeMenu}
                                className="text-4xl font-bold uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500 hover:to-neon transition-all"
                            >
                                {link.name}
                            </Link>
                        </motion.div>
                    ))}

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mt-8"
                    >
                        <Link href="https://calendly.com/theballersae/30min" target="_blank" onClick={closeMenu}>
                            <button className="px-10 py-4 bg-neon text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(204,255,0,0.3)]">
                                Book Strategy Call
                            </button>
                        </Link>
                    </motion.div>
                </nav>
            </motion.div>
        </>,
        document.body
    )
}

