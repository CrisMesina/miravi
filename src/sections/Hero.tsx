import { useState } from "react";
import { Arrow } from "../assets/icons/Arrow";

const slides = [
    {
        title: "Calidad en cada detalle",
        description: "Descubre una forma más simple de encontrar lo que necesitas.",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=2000&q=85",
    },
    {
        title: "Tu opinión nos inspira",
        description: "Conoce nuestras recomendaciones y comparte tu experiencia para seguir mejorando juntos.",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=2000&q=85",
    },
    {
        title: "Tu próximo proyecto comienza aquí",
        description: "Conoce nuestros servicios y encuentra la opción ideal para ti.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000&q=85",
    },
];

export function Hero() {
    const [activeSlide, setActiveSlide] = useState(0);

    const showSlide = (index: number) => {
        setActiveSlide((index + slides.length) % slides.length);
    };

    return (
        <section
            id="inicio"
            className="relative isolate mx-auto w-full max-w-[1600px] overflow-hidden bg-stone-900 text-white"
            aria-roledescription="carrusel"
            aria-label="Presentación de Miravi"
        >
            <div
                className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
                style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
                {slides.map((slide, index) => (
                    <article
                        key={slide.title}
                        aria-roledescription="diapositiva"
                        aria-label={`${index + 1} de ${slides.length}`}
                        aria-hidden={activeSlide !== index}
                        className="relative flex min-h-130 min-w-full items-center sm:min-h-150"
                    >
                        <img
                            src={slide.image}
                            alt=""
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover"
                            fetchPriority={index === 0 ? "high" : "auto"}
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-stone-950/80 via-stone-950/45 to-stone-950/10" />

                        <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-20 sm:px-8 lg:px-12">

                            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
                                {slide.title}
                            </h1>
                            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                                {slide.description}
                            </p>
                            <a
                                href="#servicios"
                                tabIndex={activeSlide === index ? 0 : -1}
                                className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-stone-900 transition hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                            >
                                Conoce nuestros servicios
                                <span aria-hidden="true" className="ml-2">
                                    <Arrow />
                                </span>
                            </a>
                        </div>
                    </article>
                ))}
            </div>

            <div className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
                <div className="flex gap-2" aria-label="Seleccionar diapositiva">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.title}
                            type="button"
                            onClick={() => showSlide(index)}
                            aria-label={`Mostrar diapositiva ${index + 1}`}
                            aria-current={activeSlide === index ? "true" : undefined}
                            className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${activeSlide === index ? "w-8 bg-white" : "w-2.5 bg-white/55 hover:bg-white/80"
                                }`}
                        />
                    ))}
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => showSlide(activeSlide - 1)}
                        aria-label="Diapositiva anterior"
                        className="flex h-11 w-11 rotate-180 items-center justify-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur transition hover:bg-white hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                            <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        onClick={() => showSlide(activeSlide + 1)}
                        aria-label="Siguiente diapositiva"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur transition hover:bg-white hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                            <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
}