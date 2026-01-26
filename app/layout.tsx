import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const outfit = Outfit({
    variable: "--font-outfit",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://theballers.xyz"),
    title: "The Ballers | New-Gen Digital Transformers",
    description:
        "The Ballers is a premier digital studio situated at the intersection of design and technology. We engineer high-octane web experiences, future-proof branding, and immersive digital ecosystems for the world's most ambitious visionaries. We are the new generation of digital transformers, defining what's next in the digital era.",
    openGraph: {
        title: "The Ballers | New-Gen Digital Transformers",
        description:
            "The Ballers is a premier digital studio situated at the intersection of design and technology. We engineer high-octane web experiences, future-proof branding, and immersive digital ecosystems for the world's most ambitious visionaries. We are the new generation of digital transformers, defining what's next in the digital era.",
        url: "https://theballers.xyz",
        siteName: "The Ballers",
        images: [
            {
                url: "/Ballers_Logo/logo-ballers.png",
                width: 1200,
                height: 630,
                alt: "The Ballers Logo",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "The Ballers | New-Gen Digital Transformers",
        description:
            "The Ballers is a premier digital studio situated at the intersection of design and technology. We engineer high-octane web experiences, future-proof branding, and immersive digital ecosystems for the world's most ambitious visionaries. We are the new generation of digital transformers, defining what's next in the digital era.",
        images: ["/Ballers_Logo/logo-ballers.png"],
    },
};

import { SpeedInsights } from "@vercel/speed-insights/next"

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body
                className={`${inter.variable} ${outfit.variable} antialiased bg-black text-white selection:bg-neon selection:text-black`}
            >
                <SmoothScroll>
                    <Header />
                    {children}
                    <SpeedInsights />
                    <Footer />
                </SmoothScroll>
            </body>
        </html>
    );
}
