const recomendaciones = [
    {
        nombre: "Camila R.",
        servicio: "Atención personalizada",
        comentario:
            "La atención fue cercana desde el primer momento. Me escucharon, respondieron todas mis dudas y me ayudaron a elegir una opción que realmente necesitaba.",
    },
    {
        nombre: "Sebastián M.",
        servicio: "Asesoría",
        comentario:
            "Me sorprendió la rapidez y la claridad de toda la información. Todo el proceso fue sencillo y el equipo estuvo siempre disponible.",
    },
    {
        nombre: "Valentina A.",
        servicio: "Servicio de Miravi",
        comentario:
            "Una experiencia muy buena. Se nota el compromiso por entregar un trabajo bien hecho y preocuparse por cada detalle.",
    },
];

export function Clientes() {
    return (
        <section id="clientes" className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
            <div className="mb-10 text-center">
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
                    Lo que dicen nuestros clientes
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-gray-200">
                    Opiniones reales sobre la experiencia de quienes confiaron en Miravi.
                </p>
            </div>

            <div className="clientes-viewport overflow-hidden">
                <div className="clientes-track flex w-max">
                    {[0, 1].map((copyIndex) => (
                        <div
                            key={copyIndex}
                            className="flex shrink-0 gap-6 pr-6"
                            aria-hidden={copyIndex === 1}
                        >
                            {recomendaciones.map((recomendacion, index) => (
                                <article
                                    key={`${copyIndex}-${recomendacion.nombre}`}
                                    className="relative flex min-h-72 w-[82vw] max-w-97.5 shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/80 bg-white/85 p-6 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-emerald-700/20 hover:shadow-xl sm:w-[360px] sm:p-8"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="absolute right-6 top-2 text-8xl font-serif leading-none text-emerald-700/10"
                                    >
                                        ”
                                    </span>

                                    <div>
                                        <div className="mb-5 flex gap-1 text-emerald-700" aria-label="5 de 5 estrellas">
                                            {Array.from({ length: 5 }).map((_, starIndex) => (
                                                <svg
                                                    key={starIndex}
                                                    viewBox="0 0 24 24"
                                                    fill="currentColor"
                                                    className="h-5 w-5"
                                                    aria-hidden="true"
                                                >
                                                    <path d="m12 2.8 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 2.8Z" />
                                                </svg>
                                            ))}
                                        </div>

                                        <blockquote className="relative text-base leading-relaxed text-stone-700">
                                            “{recomendacion.comentario}”
                                        </blockquote>
                                    </div>

                                    <div className="mt-8 flex items-center gap-4 border-t border-stone-200 pt-5">
                                        <div
                                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-bold ${index % 2 === 0
                                                ? "bg-emerald-100 text-emerald-800"
                                                : "bg-green-200 text-stone-700"
                                                }`}
                                            aria-hidden="true"
                                        >
                                            <img src="/logo.jpg" loading="lazy" className="rounded-full shadow-lg p-1" alt={`Imagen de ${recomendacion.nombre}`} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-stone-900">{recomendacion.nombre}</p>
                                            <p className="mt-0.5 text-sm text-stone-500">{recomendacion.servicio}</p>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}