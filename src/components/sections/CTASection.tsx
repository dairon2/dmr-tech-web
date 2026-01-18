import styles from "./CTASection.module.css";

export default function CTASection() {
    return (
        <section className={styles.cta} id="contacto">
            {/* Background Effects */}
            <div className={styles.glowOrb1} aria-hidden="true"></div>
            <div className={styles.glowOrb2} aria-hidden="true"></div>

            <div className={styles.container}>
                <div className={styles.content}>
                    <span className={styles.label}>¿Listo para transformar tu operación?</span>
                    <h2 className={styles.title}>
                        Tu próximo paso hacia la
                        <br />
                        <span className={styles.gradientText}>eficiencia digital.</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Agenda una sesión estratégica de 30 minutos. Sin compromiso,
                        sin pitch de ventas—solo un análisis honesto de cómo podemos
                        impactar tu negocio.
                    </p>

                    <div className={styles.ctaGroup}>
                        <a href="mailto:contacto@dmrtech.cloud" className={styles.ctaPrimary}>
                            Agenda tu consulta gratuita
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
                        <a href="mailto:contacto@dmrtech.cloud" className={styles.ctaSecondary}>
                            contacto@dmrtech.cloud
                        </a>
                    </div>

                    <div className={styles.trustSignals}>
                        <div className={styles.trustItem}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <path d="M9 12l2 2 4-4" />
                            </svg>
                            <span>Sin compromiso</span>
                        </div>
                        <div className={styles.trustItem}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 6v6l4 2" />
                            </svg>
                            <span>Respuesta en 24h</span>
                        </div>
                        <div className={styles.trustItem}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            <span>Atención directa del equipo senior</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
