import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://dmrtech.cloud"),
    title: {
        default: "DMR-TECH | Arquitectos de la Eficiencia Digital",
        template: "%s | DMR-TECH",
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "32x32" },
            { url: "/icon.png", sizes: "512x512", type: "image/png" },
        ],
        apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    description:
        "Desarrollamos software a medida de alto rendimiento, automatizamos procesos complejos e integramos Inteligencia Artificial para transformar tu negocio. Código limpio, automatización inteligente, resultados tangibles.",
    keywords: [
        "desarrollo software a medida",
        "automatización de procesos",
        "inteligencia artificial empresarial",
        "transformación digital",
        "RPA",
        "machine learning",
        "APIs RESTful",
        "microservicios",
        "consultoría tecnológica",
        "integración de sistemas",
    ],
    authors: [{ name: "DMR-TECH", url: "https://dmrtech.cloud" }],
    creator: "DMR-TECH",
    publisher: "DMR-TECH",
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "es_ES",
        url: "https://dmrtech.cloud",
        siteName: "DMR-TECH",
        title: "DMR-TECH | Arquitectos de la Eficiencia Digital",
        description:
            "Software a medida, automatización inteligente e IA para empresas que buscan resultados tangibles.",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "DMR-TECH - Desarrollo, Automatización e Inteligencia Artificial",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "DMR-TECH | Arquitectos de la Eficiencia Digital",
        description:
            "Software a medida, automatización inteligente e IA para empresas que buscan resultados tangibles.",
        images: ["/og-image.png"],
        creator: "@dmrtech",
    },
    alternates: {
        canonical: "https://dmrtech.cloud",
    },
    category: "technology",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className={inter.variable}>
            <head>
                {/* JSON-LD Structured Data for Organization */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Organization",
                            name: "DMR-TECH",
                            url: "https://dmrtech.cloud",
                            logo: "https://dmrtech.cloud/logo.png",
                            description:
                                "Arquitectos de la Eficiencia Digital. Desarrollamos software a medida, automatizamos procesos e integramos IA.",
                            sameAs: [
                                "https://linkedin.com/company/dmrtech",
                                "https://twitter.com/dmrtech",
                            ],
                            contactPoint: {
                                "@type": "ContactPoint",
                                contactType: "sales",
                                availableLanguage: ["Spanish", "English"],
                            },
                            areaServed: "Worldwide",
                            serviceType: [
                                "Custom Software Development",
                                "Process Automation",
                                "Artificial Intelligence Integration",
                                "Digital Transformation Consulting",
                            ],
                        }),
                    }}
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
