import { Arrow } from "../assets/icons/Arrow";

interface Service {
    etiqueta: string;
    src: string;
}

interface ServicesProps {
    imagenes: Service[];
}

export function Servicios({ imagenes }: ServicesProps) {
    return (
        <section id="servicios" className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
            <div className="mb-10 max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                    Nuestros servicios
                </h2>
                <div className="border w-15 bg-black h-1 mt-2"></div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {imagenes.map((imagen, index) => (
                    <article
                        key={`${imagen.src}-${index}`}
                        className="group overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                            <img
                                src={imagen.src}
                                alt={imagen.etiqueta}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-stone-950/55 via-transparent to-transparent" />
                            <span className="absolute bottom-5 left-5 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                                Servicio
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-4 p-5">
                            <h3 className="text-lg font-semibold text-stone-900">
                                {imagen.etiqueta}
                            </h3>
                            <span
                                aria-hidden="true"
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 transition group-hover:bg-emerald-700 group-hover:text-white"
                            >
                                <Arrow />
                            </span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}