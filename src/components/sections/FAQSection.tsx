"use client";

import { useState } from "react";
import styles from "./FAQSection.module.css";

const faqs = [
    {
        question: "¿Cuánto tiempo toma un proyecto típico de desarrollo a medida?",
        answer:
            "La duración depende de la complejidad, pero un MVP funcional suele estar listo en 8-12 semanas. Proyectos enterprise más complejos pueden tomar 4-6 meses. Trabajamos en sprints de 2 semanas con entregas incrementales, así que ves progreso desde la primera quincena.",
    },
    {
        question: "¿Qué diferencia a DMR-TECH de otras agencias de desarrollo?",
        answer:
            "No somos generalistas. Nos especializamos en la intersección de desarrollo robusto, automatización inteligente e IA—tres áreas que multiplicamos en un solo flujo de trabajo coherente. Además, cada proyecto incluye arquitectura pensada para escalar, no parches que generan deuda técnica.",
    },
    {
        question: "¿Trabajan con empresas de mi tamaño/industria?",
        answer:
            "Trabajamos con startups en fase de escalado y empresas medianas-grandes. Lo que buscamos es un fit de mentalidad: clientes que entienden que la tecnología es inversión, no gasto. Tenemos experiencia en Retail, Fintech, Logística, Salud, Manufactura y SaaS.",
    },
    {
        question: "¿Cómo se estructura el costo de un proyecto?",
        answer:
            "Ofrecemos modelos por proyecto (precio fijo con alcance definido) y por retainer mensual para desarrollo continuo. La consulta inicial es sin costo—ahí evaluamos tus necesidades y te damos un estimado transparente antes de cualquier compromiso.",
    },
    {
        question: "¿Qué pasa después del lanzamiento?",
        answer:
            "El go-live no es el fin, es el inicio. Incluimos un período de soporte post-lanzamiento, monitoreo proactivo y capacitación para tu equipo. Ofrecemos planes de mantenimiento continuo y evolución de producto para clientes que buscan mejora constante.",
    },
    {
        question: "¿Pueden integrarse con nuestros sistemas existentes?",
        answer:
            "Absolutamente. La integración con sistemas legados es una de nuestras especialidades. Ya sea conectar con ERPs como SAP u Oracle, CRMs como Salesforce, o APIs de terceros, diseñamos arquitecturas que se comunican fluidamente con tu stack actual.",
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    // Generate FAQ Schema for SEO
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };

    return (
        <section className={styles.faq} id="faq">
            {/* JSON-LD Schema for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <div className={styles.container}>
                {/* Section Header */}
                <div className={styles.header}>
                    <span className={styles.label}>Preguntas Frecuentes</span>
                    <h2 className={styles.title}>
                        Resolvemos tus dudas
                        <br />
                        <span className={styles.gradientText}>antes de empezar.</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Transparencia desde el día cero. Si tu pregunta no está aquí,
                        agenda una consulta y la resolvemos juntos.
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className={styles.accordion}>
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`${styles.item} ${openIndex === index ? styles.open : ""}`}
                        >
                            <button
                                className={styles.question}
                                onClick={() => toggleFAQ(index)}
                                aria-expanded={openIndex === index}
                                aria-controls={`faq-answer-${index}`}
                            >
                                <span>{faq.question}</span>
                                <svg
                                    className={styles.icon}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </button>
                            <div
                                id={`faq-answer-${index}`}
                                className={styles.answer}
                                role="region"
                                aria-hidden={openIndex !== index}
                            >
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
