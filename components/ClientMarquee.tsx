"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface ClientMarqueeProps {
    logos: string[]
}

export default function ClientMarquee({ logos }: ClientMarqueeProps) {
    return (
        <section className="absolute bottom-0 w-full z-20 overflow-hidden pb-8 pt-12">
            {/* Gradient Overlay for Readability */}
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

            {/* Label */}
            <div className="relative z-10 text-center mb-6">
                <p className="text-zinc-400 text-xs sm:text-xs font-medium tracking-[0.2em] uppercase opacity-80">
                    Trusted by leaders across industries
                </p>
            </div>

            {/* Marquee Container */}
            <div className="relative flex select-none overflow-hidden mask-linear-fade">
                {/* Track 1 */}
                <motion.div
                    className="flex min-w-full shrink-0 gap-12 sm:gap-20 items-center px-4 sm:px-8"
                    animate={{
                        x: ["0%", "-100%"],
                    }}
                    transition={{
                        duration: 40,
                        repeat: Infinity,
                        ease: "linear",
                        repeatType: "loop",
                    }}
                >
                    {logos.map((logo, index) => (
                        <LogoItem key={`track1-${index}`} src={logo} />
                    ))}
                </motion.div>

                {/* Track 2 (Duplicate) */}
                <motion.div
                    className="flex min-w-full shrink-0 gap-12 sm:gap-20 items-center px-4 sm:px-8"
                    animate={{
                        x: ["0%", "-100%"],
                    }}
                    transition={{
                        duration: 40,
                        repeat: Infinity,
                        ease: "linear",
                        repeatType: "loop",
                    }}
                >
                    {logos.map((logo, index) => (
                        <LogoItem key={`track2-${index}`} src={logo} />
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

const LARGE_LOGOS = [
    "AOSmith",
    "Archroma",
    "bank_muscat",
    "Narinder_Mohan",
    "Yatharth",
    "PSSTec",
    "XSInfosol",
    "ONGC",
    "Lotus"
];

function LogoItem({ src }: { src: string }) {
    const isLarge = LARGE_LOGOS.some(name => src.toLowerCase().includes(name.toLowerCase()));
    const isExtraLarge = src.toLowerCase().includes("narinder_mohan");

    let sizeClass = "w-[120px] sm:w-[160px] h-[40px] sm:h-[56px]"; // Default
    if (isExtraLarge) {
        sizeClass = "w-[200px] sm:w-[240px] h-[70px] sm:h-[90px]";
    } else if (isLarge) {
        sizeClass = "w-[160px] sm:w-[200px] h-[60px] sm:h-[80px]";
    }

    return (
        <div className={`relative group flex items-center justify-center shrink-0 ${sizeClass}`}>
            <Image
                src={src}
                alt="Client Logo"
                fill
                className="object-contain opacity-90 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110 group-hover:brightness-110 filter will-change-transform"
                sizes="(max-width: 768px) 120px, 160px"
            />
        </div>
    )
}
