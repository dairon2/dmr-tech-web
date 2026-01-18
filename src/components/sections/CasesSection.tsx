import styles from "./CasesSection.module.css";

const metrics = [
    {
        value: "40%",
        label: "Reducción promedio en tiempos de procesamiento",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
    },
    {
        value: "60%",
        label: "Menos tareas manuales repetitivas",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V10" />
                <path d="M18 20V4" />
                <path d="M6 20v-4" />
            </svg>
        ),
    },
    {
        value: "3.5x",
        label: "ROI promedio en el primer año",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
        ),
    },
    {
        value: "98%",
        label: "Satisfacción de clientes post-proyecto",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
            </svg>
        ),
    },
];

const industries = [
    "Retail & eCommerce",
    "Fintech",
    "Logística",
    "Salud",
    "Manufactura",
    "SaaS",
];

export default function CasesSection() {
    return (
        <section className={styles.cases} id="resultados">
            <div className={styles.container}>
                {/* Section Header */}
                <div className={styles.header}>
                    <span className={styles.label}>Resultados Comprobados</span>
                    <h2 className={styles.title}>
                        Números que hablan,
                        <br />
                        <span className={styles.gradientText}>no promesas vacías.</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Métricas reales de proyectos completados. Porque en DMR-TECH,
                        el éxito se mide en impacto de negocio, no en líneas de código.
                    </p>
                </div>

                {/* Metrics Grid */}
                <div className={styles.metricsGrid}>
                    {metrics.map((metric) => (
                        <div key={metric.value} className={styles.metricCard}>
                            <div className={styles.metricIcon}>{metric.icon}</div>
                            <span className={styles.metricValue}>{metric.value}</span>
                            <span className={styles.metricLabel}>{metric.label}</span>
                        </div>
                    ))}
                </div>

                {/* Industries */}
                <div className={styles.industries}>
                    <span className={styles.industriesLabel}>Industrias donde generamos impacto:</span>
                    <div className={styles.industryTags}>
                        {industries.map((industry) => (
                            <span key={industry} className={styles.industryTag}>
                                {industry}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Testimonial Quote */}
                <blockquote className={styles.testimonial}>
                    <p className={styles.testimonialText}>
                        &quot;DMR-TECH transformó nuestra operación de facturación de 3 días a 4 horas.
                        No solo automatizaron el proceso—rediseñaron cómo pensamos sobre eficiencia.&quot;
                    </p>
                    <footer className={styles.testimonialAuthor}>
                        <div className={styles.authorInfo}>
                            <span className={styles.authorName}>Director de Operaciones</span>
                            <span className={styles.authorRole}>Empresa Retail Top 50 LATAM</span>
                        </div>
                    </footer>
                </blockquote>
            </div>
        </section>
    );
}
