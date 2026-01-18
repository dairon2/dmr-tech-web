import styles from "./HeroSection.module.css";

const techBadges = [
    "Python",
    "TypeScript",
    "React",
    "Node.js",
    "Azure",
    "AWS",
    "Docker",
    "Kubernetes",
];

export default function HeroSection() {
    return (
        <section className={styles.hero} id="inicio">
            {/* Background Effects */}
            <div className={styles.backgroundGrid} aria-hidden="true"></div>
            <div className={styles.glowOrb1} aria-hidden="true"></div>
            <div className={styles.glowOrb2} aria-hidden="true"></div>

            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Eyebrow Label */}
                    <span className={styles.eyebrow}>
                        Desarrollo · Automatización · Inteligencia Artificial
                    </span>

                    {/* Main Headline */}
                    <h1 className={styles.headline}>
                        Convertimos tu{" "}
                        <span className={styles.gradientText}>complejidad operativa</span>
                        <br />
                        en ventaja competitiva
                    </h1>

                    {/* Subheadline */}
                    <p className={styles.subheadline}>
                        Desarrollamos software a medida que elimina fricción, automatizamos
                        procesos que drenan recursos, e integramos IA que transforma datos
                        en decisiones. Sin humo tecnológico—solo impacto medible en tu ROI.
                    </p>

                    {/* CTA Buttons */}
                    <div className={styles.ctaGroup}>
                        <a href="#contacto" className={styles.ctaPrimary}>
                            Agenda una consulta estratégica
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M5 10h10M12 6l4 4-4 4" />
                            </svg>
                        </a>
                        <a href="#servicios" className={styles.ctaSecondary}>
                            Explora nuestras soluciones
                        </a>
                    </div>

                    {/* Tech Stack Badges */}
                    <div className={styles.techStack}>
                        <span className={styles.techLabel}>Stack tecnológico:</span>
                        <div className={styles.badges}>
                            {techBadges.map((tech) => (
                                <span key={tech} className={styles.badge}>
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Metrics Row */}
                <div className={styles.metricsRow}>
                    <div className={styles.metric}>
                        <span className={styles.metricValue}>40%</span>
                        <span className={styles.metricLabel}>Reducción en tiempos de procesamiento</span>
                    </div>
                    <div className={styles.metricDivider}></div>
                    <div className={styles.metric}>
                        <span className={styles.metricValue}>60%</span>
                        <span className={styles.metricLabel}>Menos tareas manuales repetitivas</span>
                    </div>
                    <div className={styles.metricDivider}></div>
                    <div className={styles.metric}>
                        <span className={styles.metricValue}>3x</span>
                        <span className={styles.metricLabel}>Velocidad de entrega de proyectos</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
