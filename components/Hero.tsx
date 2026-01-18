"use client"

import { useRef, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import ClientMarquee from "./ClientMarquee"

export default function Hero({ logos }: { logos: string[] }) {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    })

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

    const desktopVideoRef = useRef<HTMLVideoElement>(null)
    const mobileVideoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        const setupVideo = (video: HTMLVideoElement | null) => {
            if (!video) return

            // Set initial start time
            if (video.readyState >= 1) {
                video.currentTime = 3
            } else {
                video.onloadedmetadata = () => {
                    video.currentTime = 3
                }
            }

            const handleTimeUpdate = () => {
                if (video.currentTime >= 8) {
                    video.pause() // Stop at 8s
                }
            }

            video.addEventListener("timeupdate", handleTimeUpdate)
            return () => video.removeEventListener("timeupdate", handleTimeUpdate)
        }

        const cleanupDesktop = setupVideo(desktopVideoRef.current)
        const cleanupMobile = setupVideo(mobileVideoRef.current)

        return () => {
            if (cleanupDesktop) cleanupDesktop()
            if (cleanupMobile) cleanupMobile()
        }
    }, [])

    return (
        <div ref={ref} id="hero" className="relative h-[100svh] w-full overflow-hidden">
            {/* Background - Sticky effect */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 z-0 bg-neutral-900"
            >
                {/* Desktop Video */}
                <video
                    ref={desktopVideoRef}
                    src="/hero-bg.mp4"
                    autoPlay
                    muted
                    loop={false}
                    playsInline
                    className="hidden md:block w-full h-full object-cover opacity-60 scale-110"
                />

                {/* Mobile Video */}
                <video
                    ref={mobileVideoRef}
                    src="/mobile-hero.mp4"
                    autoPlay
                    muted
                    loop={false}
                    playsInline
                    className="block md:hidden w-full h-full object-cover opacity-60 scale-110"
                />

                {/* Grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#222_1px,transparent_1px),linear-gradient(to_bottom,#222_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
            </motion.div>

            {/* Client Logo Marquee */}
            <ClientMarquee logos={logos} />
        </div>
    )
}
