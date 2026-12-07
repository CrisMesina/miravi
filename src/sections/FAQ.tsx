import { useState } from "react";

const preguntas = [
    {
        pregunta: "¿Qué servicios ofrece Miravi?",
        respuesta:
            "Ofrecemos soluciones personalizadas para ayudarte a encontrar opciones que se adapten a tus necesidades. Contáctanos para conocer con detalle cuál servicio es el indicado para tu proyecto.",
    },
    {
        pregunta: "¿Cómo puedo solicitar una cotización?",
        respuesta:
            "Puedes enviarnos un mensaje a través de WhatsApp desde el botón de la página o escribirnos a nuestras redes sociales. Nuestro equipo te responderá con la información y los siguientes pasos.",
    },
    {
        pregunta: "¿Cuánto tiempo demora una atención?",
        respuesta:
            "El tiempo depende del tipo de servicio y su alcance. Una vez que conozcamos tu requerimiento, te indicaremos los tiempos estimados y la disponibilidad antes de comenzar.",
    },
    {
        pregunta: "¿Puedo solicitar una atención personalizada?",
        respuesta:
            "Sí. Cada consulta se revisa de forma individual para ofrecerte una respuesta y una propuesta adaptada a tus objetivos.",
    },
    {
        pregunta: "¿Cómo puedo conocer la opinión de otros clientes?",
        respuesta:
            "Puedes revisar las recomendaciones compartidas por nuestra comunidad en nuestras redes sociales. También puedes escribirnos si tienes alguna duda sobre experiencias anteriores.",
    },
];

export function FAQ() {
    const [preguntaAbierta, setPreguntaAbierta] = useState<number | null>(0);

    return (
        <section id="faq" className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
            <div className="mb-10 text-center">
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
                    ¿Tienes alguna duda?
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-gray-200">
                    Aquí encontrarás respuestas rápidas a las consultas más comunes.
                </p>
            </div>

            <div className="mx-auto max-w-4xl space-y-3">
                {preguntas.map((item, index) => {
                    const abierta = preguntaAbierta === index;

                    return (
                        <article
                            key={item.pregunta}
                            className={`overflow-hidden rounded-2xl border transition duration-300 ${abierta
                                ? "border-emerald-700/30 bg-white shadow-lg"
                                : "border-stone-200/80 bg-white/75 shadow-sm hover:border-emerald-700/20"
                                }`}
                        >
                            <h3>
                                <button
                                    type="button"
                                    onClick={() => setPreguntaAbierta(abierta ? null : index)}
                                    aria-expanded={abierta}
                                    aria-controls={`faq-respuesta-${index}`}
                                    className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-7 sm:py-6"
                                >
                                    <span className="font-semibold text-stone-900 sm:text-lg">
                                        {item.pregunta}
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-300 ${abierta
                                            ? "rotate-45 bg-emerald-700 text-white"
                                            : "bg-stone-100 text-stone-700"
                                            }`}
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                                            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                        </svg>
                                    </span>
                                </button>
                            </h3>

                            <div
                                id={`faq-respuesta-${index}`}
                                className={`grid transition-[grid-template-rows] duration-300 ${abierta ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="px-5 pb-5 text-sm leading-relaxed text-stone-600 sm:px-7 sm:pb-6 sm:text-base">
                                        {item.respuesta}
                                    </p>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}