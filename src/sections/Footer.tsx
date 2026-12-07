const enlaces = [
    { etiqueta: "Inicio", href: "#inicio" },
    { etiqueta: "Clientes", href: "#clientes" },
    { etiqueta: "Redes", href: "#redes" },
    { etiqueta: "Preguntas frecuentes", href: "#faq" },
];

const whatsapp = "https://wa.me/56979165611?text=Hola!%20Quiero%20hacerles%20un%20pedido.";

export function Footer() {
    return (
        <footer className="border-t border-stone-200/80 bg-white/80 text-stone-700 backdrop-blur-sm dark:border-stone-800 dark:bg-stone-950/80 dark:text-stone-300">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-8 md:grid-cols-3">
                <div>
                    <a
                        href="#inicio"
                        className="text-2xl font-bold italic text-stone-900 dark:text-white"
                    >
                        Miravi
                    </a>
                    <p className="mt-3 max-w-xs text-sm leading-6">
                        Conoce nuestro trabajo y contáctanos para realizar tu pedido.
                    </p>
                </div>

                <nav aria-label="Navegación del pie de página">
                    <h2 className="font-semibold text-stone-900 dark:text-white">
                        Explora
                    </h2>
                    <ul className="mt-4 space-y-3 text-sm">
                        {enlaces.map((enlace) => (
                            <li key={enlace.href}>
                                <a
                                    href={enlace.href}
                                    className="transition-colors hover:text-emerald-700 dark:hover:text-emerald-400"
                                >
                                    {enlace.etiqueta}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <h2 className="font-semibold text-stone-900 dark:text-white">
                        Conversemos
                    </h2>
                    <ul className="mt-4 space-y-3 text-sm">
                        <li>
                            <a
                                href={whatsapp}
                                target="_blank"
                                rel="noreferrer"
                                className="transition-colors hover:text-emerald-700 dark:hover:text-emerald-400"
                            >
                                Escríbenos por WhatsApp
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://www.instagram.com/miravi.cl/"
                                target="_blank"
                                rel="noreferrer"
                                className="transition-colors hover:text-emerald-700 dark:hover:text-emerald-400"
                            >
                                Síguenos en Instagram
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-stone-200/80 px-6 py-5 text-center text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
                © {new Date().getFullYear()} Miravi.
            </div>
        </footer>
    );
}