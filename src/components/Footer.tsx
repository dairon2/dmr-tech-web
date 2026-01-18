import styles from "./Footer.module.css";

const footerLinks = {
    servicios: [
        { label: "Desarrollo a Medida", href: "#servicios" },
        { label: "Automatización", href: "#servicios" },
        { label: "Inteligencia Artificial", href: "#servicios" },
        { label: "Consultoría", href: "#servicios" },
    ],
    empresa: [
        { label: "Sobre Nosotros", href: "#" },
        { label: "Proceso", href: "#proceso" },
        { label: "Casos de Éxito", href: "#resultados" },
        { label: "Blog", href: "#" },
    ],
    contacto: [
        { label: "contacto@dmrtech.cloud", href: "mailto:contacto@dmrtech.cloud" },
        { label: "LinkedIn", href: "https://linkedin.com/company/dmrtech" },
        { label: "GitHub", href: "https://github.com/dmrtech" },
    ],
};

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Main Footer Content */}
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.brandColumn}>
                        <a href="/" className={styles.logo}>
                            <svg
                                className={styles.logoIcon}
                                viewBox="0 0 48 48"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M38 26c0-5.523-4.477-10-10-10a10 10 0 00-9.17 6.02A8 8 0 0012 30a8 8 0 008 8h16a6 6 0 006-6 6 6 0 00-4-5.66"
                                    stroke="url(#footerGradient)"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    fill="none"
                                />
                                <path
                                    d="M20 28c2-2 5-2 7 0M17 32c3-3 8-3 11 0"
                                    stroke="url(#footerGradient)"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    fill="none"
                                />
                                <defs>
                                    <linearGradient id="footerGradient" x1="10" y1="16" x2="42" y2="38" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#00D4FF" />
                                        <stop offset="1" stopColor="#8B5CF6" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <span className={styles.logoText}>
                                <span className={styles.logoBold}>dmrtech</span>
                                <span className={styles.logoLight}>.cloud</span>
                            </span>
                        </a>
                        <p className={styles.tagline}>
                            Arquitectos de la Eficiencia Digital.
                            <br />
                            Código limpio, automatización inteligente, resultados tangibles.
                        </p>
                    </div>

                    {/* Links Columns */}
                    <div className={styles.linksColumn}>
                        <h4 className={styles.columnTitle}>Servicios</h4>
                        <ul className={styles.linksList}>
                            {footerLinks.servicios.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className={styles.link}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.linksColumn}>
                        <h4 className={styles.columnTitle}>Empresa</h4>
                        <ul className={styles.linksList}>
                            {footerLinks.empresa.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className={styles.link}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.linksColumn}>
                        <h4 className={styles.columnTitle}>Contacto</h4>
                        <ul className={styles.linksList}>
                            {footerLinks.contacto.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className={styles.link}
                                        target={link.href.startsWith("http") ? "_blank" : undefined}
                                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottomBar}>
                    <p className={styles.copyright}>
                        © {currentYear} DMR-TECH. Todos los derechos reservados.
                    </p>
                    <div className={styles.legalLinks}>
                        <a href="#" className={styles.legalLink}>
                            Política de Privacidad
                        </a>
                        <span className={styles.separator}>•</span>
                        <a href="#" className={styles.legalLink}>
                            Términos de Servicio
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
