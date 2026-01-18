"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

interface FeaturedProjectCardProps {
    title: string
    client: string
    image: string
    metrics: string[]
    link: string
    delay?: number
}

export default function FeaturedProjectCard({ title, client, image, metrics, link, delay = 0 }: FeaturedProjectCardProps) {
    return (
        <Link href={link} className="block h-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay }}
                className="group relative flex flex-col h-[280px] w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 transition-all duration-500 hover:border-white/20"
                whileHover={{ scale: 1.02 }}
            >
                {/* Background Noise/Gradient */}
                <div className="absolute inset-0 z-0 bg-gradient-to-b from-white/[0.02] to-transparent" />

                {/* Content Container */}
                <div className="relative z-20 flex h-full flex-col p-6">
                    {/* Top: Logo & Title */}
                    <div className="flex justify-between items-start mb-auto">
                        <div>
                            <span className="mb-2 block text-xs font-medium text-zinc-500 uppercase tracking-widest">
                                for {client}
                            </span>
                            <h3 className="text-2xl font-bold text-white leading-tight drop-shadow-md pr-4">
                                {title}
                            </h3>
                        </div>
                        {/* Compact Logo */}
                        <div className="relative w-12 h-12 flex-shrink-0 opacity-50 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0">
                            <Image
                                src={image}
                                alt={`${client} logo`}
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>

                    {/* Bottom: Metrics & Action */}
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-1">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {metrics.map((metric, i) => (
                                <span
                                    key={i}
                                    className="inline-flex items-center rounded-full border border-neon/20 bg-neon/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neon shadow-[0_0_10px_rgba(204,255,0,0.05)] backdrop-blur-sm"
                                >
                                    {metric}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center gap-2 overflow-hidden opacity-0 transition-all duration-500 group-hover:opacity-100">
                            <span className="text-xs font-bold text-white border-b border-neon pb-0.5">VIEW MORE PROJECTS</span>
                            <ArrowUpRight className="h-3 w-3 text-neon" />
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    )
}
