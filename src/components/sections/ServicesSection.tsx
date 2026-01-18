import styles from "./ServicesSection.module.css";

const services = [
    {
        id: "desarrollo",
        icon: (
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="8" width="36" height="28" rx="3" stroke="currentColor" strokeWidth="2" />
                <path d="M6 14h36" stroke="currentColor" strokeWidth="2" />
                <circle cx="10" cy="11" r="1" fill="currentColor" />
                <circle cx="14" cy="11" r="1" fill="currentColor" />
                <circle cx="18" cy="11" r="1" fill="currentColor" />
                <path d="M16 24l-4 4 4 4M32 24l4 4-4 4M26 20l-4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: "Desarrollo a Medida",
        subtitle: "Software que se adapta a tu negocio, no al revés",
        description:
            "Construimos arquitecturas robustas con microservicios, APIs RESTful y frontends modernos. Cada línea de código está diseñada para escalar con tu crecimiento y reducir la deuda técnica a largo plazo.",
        features: [
            "Arquitectura de microservicios escalable",
            "APIs RESTful y GraphQL optimizadas",
            "Aplicaciones web y móviles nativas",
            "Integración con sistemas legados",
        ],
        benefit: "Reduce tiempos de desarrollo hasta un 40% con código modular y reutilizable.",
    },
    {
        id: "automatizacion",
        icon: (
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2" />
                <path d="M24 12v12l8 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 24h-4M40 24h-4M24 8V4M24 44v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="24" cy="24" r="3" fill="currentColor" />
            </svg>
        ),
        title: "Automatización Inteligente",
        subtitle: "Elimina tareas repetitivas, libera talento humano",
        description:
            "Implementamos flujos de trabajo automatizados con RPA, integración de APIs y orquestación de procesos. Convertimos horas de trabajo manual en segundos de ejecución automática.",
        features: [
            "RPA con robots de software",
            "Workflows empresariales inteligentes",
            "Integración de plataformas (CRM, ERP, BI)",
            "Monitoreo y alertas en tiempo real",
        ],
        benefit: "Empresas reportan hasta 60% menos tiempo en tareas administrativas.",
    },
    {
        id: "ia",
        icon: (
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 6l18 10.5v15L24 42 6 31.5v-15L24 6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M6 16.5L24 27l18-10.5M24 27v15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="24" cy="21" r="6" stroke="currentColor" strokeWidth="2" />
                <path d="M24 18v6M21 21h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
        ),
        title: "Inteligencia Artificial",
        subtitle: "Datos que hablan, decisiones que impactan",
        description:
            "Desde Machine Learning predictivo hasta IA Generativa, transformamos tus datos en insights accionables. Implementamos modelos que entienden lenguaje natural, predicen tendencias y automatizan decisiones.",
        features: [
            "Machine Learning y análisis predictivo",
            "Procesamiento de Lenguaje Natural (NLP)",
            "IA Generativa para contenido y código",
            "Computer Vision para análisis visual",
        ],
        benefit: "Mejora la precisión de decisiones en un 35% con analytics basado en IA.",
    },
];

export default function ServicesSection() {
    return (
        <section className={styles.services} id="servicios">
            <div className={styles.container}>
                {/* Section Header */}
                <div className={styles.header}>
                    <span className={styles.label}>Nuestros Servicios</span>
                    <h2 className={styles.title}>
                        Tres pilares. Un objetivo:
                        <br />
                        <span className={styles.gradientText}>Tu eficiencia digital.</span>
                    </h2>
                    <p className={styles.subtitle}>
                        No somos generalistas. Nos especializamos en las tres áreas que más
                        impacto generan en la transformación digital de empresas modernas.
                    </p>
                </div>

                {/* Services Grid */}
                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <article key={service.id} className={styles.card} style={{ animationDelay: `${index * 100}ms` }}>
                            <div className={styles.cardIcon}>{service.icon}</div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardSubtitle}>{service.subtitle}</p>
                            <p className={styles.cardDescription}>{service.description}</p>

                            <ul className={styles.featureList}>
                                {service.features.map((feature) => (
                                    <li key={feature} className={styles.featureItem}>
                                        <svg
                                            className={styles.checkIcon}
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className={styles.benefitBox}>
                                <span className={styles.benefitLabel}>Impacto típico:</span>
                                <p className={styles.benefitText}>{service.benefit}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
