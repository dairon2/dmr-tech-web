"use client";

import { useState, useEffect } from "react";
import styles from "./Header.module.css";

const navLinks = [
    { href: "#servicios", label: "Servicios" },
    { href: "#proceso", label: "Proceso" },
    { href: "#resultados", label: "Resultados" },
    { href: "#faq", label: "FAQ" },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
            <div className={styles.container}>
                {/* Logo */}
                <a href="/" className={styles.logo}>
                    <svg
                        className={styles.logoIcon}
                        viewBox="0 0 48 48"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* Cloud shape */}
                        <path
                            d="M38 26c0-5.523-4.477-10-10-10a10 10 0 00-9.17 6.02A8 8 0 0012 30a8 8 0 008 8h16a6 6 0 006-6 6 6 0 00-4-5.66"
                            stroke="url(#cloudGradient)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            fill="none"
                        />
                        {/* Inner swirl lines */}
                        <path
                            d="M20 28c2-2 5-2 7 0M17 32c3-3 8-3 11 0"
                            stroke="url(#cloudGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            fill="none"
                        />
                        <defs>
                            <linearGradient id="cloudGradient" x1="10" y1="16" x2="42" y2="38" gradientUnits="userSpaceOnUse">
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

                {/* Desktop Navigation */}
                <nav className={styles.nav}>
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={styles.navLink}
                            onClick={(e) => handleNavClick(e, link.href)}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* CTA Button */}
                <a href="#contacto" className={styles.ctaButton}>
                    Hablemos
                </a>

                {/* Mobile Menu Button */}
                <button
                    className={`${styles.mobileMenuBtn} ${isMobileMenuOpen ? styles.open : ""}`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.open : ""}`}>
                <nav className={styles.mobileNav}>
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={styles.mobileNavLink}
                            onClick={(e) => handleNavClick(e, link.href)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a href="#contacto" className={styles.mobileCta} onClick={() => setIsMobileMenuOpen(false)}>
                        Hablemos
                    </a>
                </nav>
            </div>
        </header>
    );
}
