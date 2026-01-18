"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface ServiceCardProps {
    title: string
    description?: string
    icon: React.ReactNode
    bullets: { icon?: React.ReactNode; text: string }[]
    processSteps: { step: number; title: string }[]
    className?: string
}

export default function ServiceCard({ title, description, icon, bullets, processSteps, className }: ServiceCardProps) {
    const [isHovered, setIsHovered] = useState(false)

    return (
        <motion.div
            className={cn(
                "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 transition-colors hover:border-neon/30 h-full flex flex-col",
                className
            )}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
        >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
                {/* Header */}
                <div className="mb-6">
                    <div className="mb-4 text-neon">{icon}</div>
                    <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
                    {description && <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>}
                </div>

                {/* Bullets */}
                <div className="space-y-3 mt-auto mb-8">
                    {bullets.map((bullet, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <span className="mt-1 text-neon/70 block min-w-[16px]">{bullet.icon || "•"}</span>
                            <span className="text-zinc-300 text-sm font-medium">{bullet.text}</span>
                        </div>
                    ))}
                </div>

                {/* Hover Process Reveal */}
                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", stiffness: 200, damping: 25, mass: 0.8 }}
                            className="absolute inset-0 z-20 bg-zinc-900/95 backdrop-blur-md p-8 flex flex-col justify-center border-t border-neon/20"
                        >
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-neon text-xs tracking-widest font-bold uppercase mb-6 block"
                            >
                                Our Process
                            </motion.span>
                            <div className="relative space-y-6">
                                {/* Vertical Line for mobile/compact or just visual guide */}
                                <motion.div
                                    initial={{ scaleY: 0, originY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-white/10"
                                />

                                {processSteps.map((step, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: 0.2 + (i * 0.1), type: "spring", stiffness: 300, damping: 20 }}
                                        className="relative pl-6 flex items-center"
                                    >
                                        <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border border-neon bg-black z-10" />
                                        <span className="text-zinc-500 text-xs font-mono mr-2">0{step.step}</span>
                                        <span className="text-white text-sm font-bold">{step.title}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    )
}
