import Link from "next/link"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
    title: string
    tags: string[]
    metrics: string[]
    client: string
    className?: string
}

export default function ProjectCard({ title, tags, metrics, client, className }: ProjectCardProps) {
    return (
        <div className={cn("group w-full border-t border-white/10 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8 hover:bg-white/[0.02] transition-colors duration-500 cursor-default", className)}>
            <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                    {tags.map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-wider text-neon border border-neon/20 px-2 py-1 rounded-full">{tag}</span>
                    ))}
                </div>
                <h3 className="text-3xl md:text-5xl font-bold text-zinc-400 group-hover:text-white transition-colors duration-300">{title}</h3>
            </div>

            <div className="flex gap-4 md:gap-8 overflow-hidden items-center">
                {metrics.map((metric, i) => (
                    <div key={i} className="hidden md:flex flex-col border-l border-white/10 pl-4 md:pl-8 opacity-60 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <span className="text-sm md:text-base font-medium text-white">{metric}</span>
                    </div>
                ))}

                <div className="hidden md:flex ml-8 items-center justify-center px-6 py-2 border border-white/10 rounded-full text-zinc-500 text-sm font-bold uppercase tracking-widest group-hover:border-neon group-hover:text-neon transition-all duration-300">
                    {client}
                </div>
            </div>
        </div>
    )
}
