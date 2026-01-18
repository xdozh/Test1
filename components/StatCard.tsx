import { cn } from "@/lib/utils"

interface StatCardProps {
    label: string
    value: string
    trend?: string
    className?: string
}

export default function StatCard({ label, value, trend, className }: StatCardProps) {
    return (
        <div className={cn("p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm flex flex-col gap-2 hover:border-neon/30 transition-colors duration-300", className)}>
            <span className="text-zinc-500 text-xs uppercase tracking-widest font-medium">{label}</span>
            <div className="flex items-end gap-3">
                <span className="text-3xl md:text-4xl font-bold text-white tabular-nums tracking-tight">{value}</span>
                {trend && (
                    <span className="text-neon text-xs font-bold mb-1.5 bg-neon/10 px-2 py-0.5 rounded-full">+{trend}</span>
                )}
            </div>
        </div>
    )
}
