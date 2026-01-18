import styles from "./ProcessSection.module.css";

const steps = [
    {
        number: "01",
        title: "Descubrimiento y Análisis",
        description:
            "Profundizamos en tu operación: entrevistas con stakeholders clave, mapeo de procesos actuales, identificación de cuellos de botella y oportunidades de automatización. No asumimos—investigamos.",
        deliverables: ["Mapa de procesos AS-IS", "Análisis de pain points", "Informe de oportunidades"],
    },
    {
        number: "02",
        title: "Arquitectura y Diseño",
        description:
            "Diseñamos la solución óptima: definición de arquitectura técnica, selección de tecnologías, diagramas de flujo TO-BE y prototipos funcionales. Cada decisión técnica está alineada con tus objetivos de negocio.",
        deliverables: ["Arquitectura técnica", "Wireframes y prototipos", "Roadmap de implementación"],
    },
    {
        number: "03",
        title: "Desarrollo Ágil",
        description:
            "Construimos en sprints de 2 semanas con entregas incrementales. Revisiones continuas, feedback integrado, testing automatizado. Ves progreso real, no promesas en PowerPoint.",
        deliverables: ["Sprints quincenales", "Demos funcionales", "Documentación técnica"],
    },
    {
        number: "04",
        title: "Despliegue y Optimización",
        description:
            "Lanzamos a producción con monitoreo proactivo, capacitación de equipos y soporte post-lanzamiento. La entrega no es el fin—es el inicio de la mejora continua.",
        deliverables: ["Go-live controlado", "Training completo", "Soporte continuo"],
    },
];

export default function ProcessSection() {
    return (
        <section className={styles.process} id="proceso">
            <div className={styles.container}>
                {/* Section Header */}
                <div className={styles.header}>
                    <span className={styles.label}>Nuestro Proceso</span>
                    <h2 className={styles.title}>
                        De la idea al impacto,
                        <br />
                        <span className={styles.gradientText}>sin sorpresas.</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Metodología probada en más de 50 proyectos. Transparencia total,
                        entregas predecibles, resultados medibles.
                    </p>
                </div>

                {/* Timeline */}
                <div className={styles.timeline}>
                    {steps.map((step, index) => (
                        <div key={step.number} className={styles.step}>
                            <div className={styles.stepNumber}>
                                <span>{step.number}</span>
                                {index < steps.length - 1 && <div className={styles.connector}></div>}
                            </div>
                            <div className={styles.stepContent}>
                                <h3 className={styles.stepTitle}>{step.title}</h3>
                                <p className={styles.stepDescription}>{step.description}</p>
                                <div className={styles.deliverables}>
                                    {step.deliverables.map((item) => (
                                        <span key={item} className={styles.deliverableTag}>
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
