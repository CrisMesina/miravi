import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { Arrow } from "../assets/icons/Arrow";

export interface ServiceProduct {
    nombre: string;
    src: string;
}

export interface Service {
    etiqueta: string;
    src: string;
    productos: ServiceProduct[];
}

interface ServicesProps {
    servicios: Service[];
}

export function Servicios({ servicios }: ServicesProps) {
    const [servicioSeleccionado, setServicioSeleccionado] = useState<Service | null>(null);
    const [indiceProductoAmpliado, setIndiceProductoAmpliado] = useState<number | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const serviciosViewportRef = useRef<HTMLDivElement>(null);
    const touchStartX = useRef<number | null>(null);
    const [puedeRetroceder, setPuedeRetroceder] = useState(false);
    const [puedeAvanzar, setPuedeAvanzar] = useState(false);
    const productoAmpliado = indiceProductoAmpliado === null
        ? null
        : servicioSeleccionado?.productos[indiceProductoAmpliado] ?? null;

    const actualizarControles = useCallback(() => {
        const viewport = serviciosViewportRef.current;
        if (!viewport) return;

        setPuedeRetroceder(viewport.scrollLeft > 1);
        setPuedeAvanzar(viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1);
    }, []);

    const cambiarImagen = (direccion: number) => {
        const totalImagenes = servicioSeleccionado?.productos.length ?? 0;
        if (indiceProductoAmpliado === null || totalImagenes < 1) return;

        setIndiceProductoAmpliado(
            (indiceProductoAmpliado + direccion + totalImagenes) % totalImagenes,
        );
    };

    const iniciarDeslizamiento = (event: TouchEvent<HTMLButtonElement>) => {
        touchStartX.current = event.changedTouches.item(0)?.clientX ?? null;
    };

    const finalizarDeslizamiento = (event: TouchEvent<HTMLButtonElement>) => {
        const startX = touchStartX.current;
        const endX = event.changedTouches.item(0)?.clientX;
        touchStartX.current = null;

        if (startX === null || endX === undefined) return;

        const distancia = endX - startX;
        if (Math.abs(distancia) >= 50) {
            cambiarImagen(distancia < 0 ? 1 : -1);
        }
    };

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (servicioSeleccionado && !dialog.open) {
            dialog.showModal();
        } else if (!servicioSeleccionado && dialog.open) {
            dialog.close();
        }
    }, [servicioSeleccionado]);

    useEffect(() => {
        const viewport = serviciosViewportRef.current;
        if (!viewport) return;

        actualizarControles();
        window.addEventListener("resize", actualizarControles);
        return () => window.removeEventListener("resize", actualizarControles);
    }, [actualizarControles, servicios.length]);

    const desplazarServicios = (direccion: -1 | 1) => {
        const viewport = serviciosViewportRef.current;
        const primeraTarjeta = viewport?.firstElementChild;
        if (!viewport || !(primeraTarjeta instanceof HTMLElement)) return;

        const gap = Number.parseFloat(window.getComputedStyle(viewport).columnGap) || 0;
        const desplazamiento = (primeraTarjeta.getBoundingClientRect().width + gap) * direccion;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            viewport.scrollLeft += desplazamiento;
        } else {
            viewport.scrollBy({ left: desplazamiento, behavior: "smooth" });
        }
    };

    return (
        <section id="servicios" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8 lg:py-24">
            <div className="mb-10 max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
                    Nuestros servicios
                </h2>
                <div className="mt-2 h-1 w-15 bg-black dark:bg-white"></div>
            </div>

            <div
                ref={serviciosViewportRef}
                onScroll={actualizarControles}
                role="region"
                aria-roledescription="carrusel"
                aria-label="Servicios disponibles"
                className="scrollbar-hidden flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3"
            >
                {servicios.map((servicio, index) => (
                    <article
                        key={`${servicio.etiqueta}-${index}`}
                        aria-roledescription="diapositiva"
                        aria-label={`Servicio ${index + 1} de ${servicios.length}`}
                        className="group w-full shrink-0 snap-start overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[calc(50%-0.75rem)] dark:border-stone-700 dark:bg-stone-900/80 lg:w-[calc(33.333%-1rem)]"
                    >
                        <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                            <img
                                src={servicio.src}
                                alt={servicio.etiqueta}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-stone-950/55 via-transparent to-transparent" />
                            <span className="absolute bottom-5 left-5 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                                Servicio {index + 1}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-4 p-5">
                            <h3 className="text-lg font-semibold text-stone-900 dark:text-white">
                                {servicio.etiqueta}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setServicioSeleccionado(servicio)}
                                aria-label={`Ver productos de ${servicio.etiqueta}`}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 transition hover:bg-emerald-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                            >
                                <Arrow />
                            </button>
                        </div>
                    </article>
                ))}
            </div>

            {(puedeRetroceder || puedeAvanzar) && (
                <div className="mt-5 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => desplazarServicios(-1)}
                        disabled={!puedeRetroceder}
                        aria-label="Servicios anteriores"
                        className="flex h-11 w-11 rotate-180 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition hover:bg-emerald-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-stone-600 dark:bg-stone-900 dark:text-white"
                    >
                        <Arrow />
                    </button>
                    <button
                        type="button"
                        onClick={() => desplazarServicios(1)}
                        disabled={!puedeAvanzar}
                        aria-label="Más servicios"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition hover:bg-emerald-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-stone-600 dark:bg-stone-900 dark:text-white"
                    >
                        <Arrow />
                    </button>
                </div>
            )}

            <dialog
                ref={dialogRef}
                aria-labelledby="productos-servicio-titulo"
                onClose={() => {
                    setServicioSeleccionado(null);
                    setIndiceProductoAmpliado(null);
                }}
                onCancel={(event) => {
                    if (indiceProductoAmpliado !== null) {
                        event.preventDefault();
                        setIndiceProductoAmpliado(null);
                    }
                }}
                onKeyDown={(event) => {
                    if (indiceProductoAmpliado === null) return;

                    if (event.key === "ArrowRight") {
                        event.preventDefault();
                        cambiarImagen(1);
                    } else if (event.key === "ArrowLeft") {
                        event.preventDefault();
                        cambiarImagen(-1);
                    }
                }}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        setServicioSeleccionado(null);
                        setIndiceProductoAmpliado(null);
                    }
                }}
                className="m-auto max-h-[85vh] w-[min(90vw,64rem)] overflow-y-auto rounded-3xl border-0 bg-white p-0 text-stone-900 shadow-2xl backdrop:bg-black/60 dark:bg-stone-900 dark:text-white"
            >
                {servicioSeleccionado && (
                    <>
                        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-stone-200 bg-white/95 p-5 backdrop-blur sm:p-7 dark:border-stone-700 dark:bg-stone-900/95">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                                    Servicio seleccionado
                                </p>
                                <h2 id="productos-servicio-titulo" className="mt-1 text-2xl font-bold sm:text-3xl">
                                    {servicioSeleccionado.etiqueta}
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={() => setServicioSeleccionado(null)}
                                aria-label="Cerrar ventana"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-100 text-xl transition hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:bg-stone-800 dark:hover:bg-stone-700"
                            >
                                ×
                            </button>
                        </div>

                        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">
                            {servicioSeleccionado.productos.map((producto, index) => (
                                <article
                                    key={`${producto.nombre}-${index}`}
                                    className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-700 dark:bg-stone-800"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setIndiceProductoAmpliado(index)}
                                        aria-label={`Ampliar ${producto.nombre}`}
                                        className="block aspect-4/3 w-full cursor-zoom-in overflow-hidden bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                                    >
                                        <img
                                            src={producto.src}
                                            alt={producto.nombre}
                                            loading="lazy"
                                            className="h-full w-full object-cover"
                                        />
                                    </button>
                                    <h3 className="p-4 font-semibold">{producto.nombre}</h3>
                                </article>
                            ))}
                        </div>

                        {productoAmpliado && (
                            <div
                                className="fixed inset-0 z-20 flex flex-col items-center justify-center gap-5 bg-black/90 p-4"
                                onClick={() => setIndiceProductoAmpliado(null)}
                            >
                                <button
                                    type="button"
                                    onClick={(event) => event.stopPropagation()}
                                    onTouchStart={iniciarDeslizamiento}
                                    onTouchEnd={finalizarDeslizamiento}
                                    onTouchCancel={() => {
                                        touchStartX.current = null;
                                    }}
                                    aria-label={`${productoAmpliado.nombre}, imagen ampliada`}
                                    className="flex min-h-0 max-h-[78vh] max-w-full touch-pan-y items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                                >
                                    <img
                                        src={productoAmpliado.src}
                                        alt={productoAmpliado.nombre}
                                        className="max-h-[78vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
                                    />
                                </button>
                                <div
                                    className="flex items-center gap-4 text-white"
                                    onClick={(event) => event.stopPropagation()}
                                >
                                    <button
                                        type="button"
                                        onClick={() => cambiarImagen(-1)}
                                        aria-label="Imagen anterior"
                                        className="flex h-11 w-11 rotate-180 items-center justify-center rounded-full border border-white/50 bg-black/30 transition hover:bg-white hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                    >
                                        <Arrow />
                                    </button>
                                    <div className="flex items-center gap-2" aria-label="Elegir imagen">
                                        {servicioSeleccionado.productos.map((producto, index) => (
                                            <button
                                                key={`${producto.nombre}-${index}`}
                                                type="button"
                                                onClick={() => setIndiceProductoAmpliado(index)}
                                                aria-label={`Mostrar imagen ${index + 1}: ${producto.nombre}`}
                                                aria-current={indiceProductoAmpliado === index ? "true" : undefined}
                                                className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${indiceProductoAmpliado === index
                                                        ? "w-8 bg-white"
                                                        : "w-2.5 bg-white/50 hover:bg-white/80"
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span aria-live="polite" className="min-w-10 text-center text-sm">
                                        {(indiceProductoAmpliado ?? 0) + 1} / {servicioSeleccionado.productos.length}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => cambiarImagen(1)}
                                        aria-label="Siguiente imagen"
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black/30 transition hover:bg-white hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                    >
                                        <Arrow />
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIndiceProductoAmpliado(null)}
                                    aria-label="Volver a los productos"
                                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-3xl text-white backdrop-blur transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    ×
                                </button>
                            </div>
                        )}
                    </>
                )}
            </dialog>
        </section>
    );
}
