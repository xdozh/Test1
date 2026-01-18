"use client"

import { useRef, ReactNode } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionProps {
    id?: string
    className?: string
    children: ReactNode
    fullScreen?: boolean
}

export default function Section({ id, className, children, fullScreen = false }: SectionProps) {
    const ref = useRef<HTMLElement>(null)

    // Basic scroll reveal animation
    return (
        <section
            id={id}
            ref={ref}
            className={cn(
                "relative w-full px-6 md:px-12 py-16 md:py-32 flex flex-col justify-center",
                fullScreen && "min-h-screen",
                className
            )}
        >
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, margin: "-10%" }}
                className="w-full max-w-7xl mx-auto"
            >
                {children}
            </motion.div>
        </section>
    )
}
