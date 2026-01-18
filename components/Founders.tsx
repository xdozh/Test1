import Image from "next/image"

const FOUNDERS = [
    {
        name: "Mehul Pasari",
        role: "Co-Founder",
        image: "/founders/Mehul.jpg"
    },
    {
        name: "Shourya Maithani",
        role: "Co-Founder",
        image: "/founders/Shourya.jpg",
        position: "object-top"
    },
    {
        name: "Aaditya Pasari",
        role: "Co-Founder",
        image: "/founders/Adi.jpg",
        position: "object-[50%_20%]"
    }
]

export default function Founders() {
    return (
        <section className="border-b border-white/10 bg-black">
            <div className="grid grid-cols-1 md:grid-cols-3">
                {FOUNDERS.map((founder, index) => (
                    <div
                        key={founder.name}
                        className={`
                            group relative aspect-[3/4] overflow-hidden border-b md:border-b-0 border-white/10
                            ${index !== FOUNDERS.length - 1 ? 'md:border-r' : ''}
                        `}
                    >
                        {/* Image */}
                        <div className="absolute inset-0">
                            <Image
                                src={founder.image}
                                alt={founder.name}
                                fill
                                className={`object-cover transition-all duration-700 group-hover:scale-105 filter grayscale hover:grayscale-0 ${founder.position || 'object-center'}`}
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                        </div>

                        {/* Text Content */}
                        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <span className="text-neon text-xs tracking-[0.3em] font-medium block mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                {founder.role.toUpperCase()}
                            </span>
                            <h3 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
                                {founder.name}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
