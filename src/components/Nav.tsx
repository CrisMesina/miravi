import { useEffect, useRef, useState } from "react";
import { Burger } from "../assets/icons/Burger";
import { Close } from "../assets/icons/Close";

interface EnlacesNav {
    etiqueta: string;
    href: string;
}

interface EnlaceNavProps {
    logo?: string;
    enlaces: EnlacesNav[];
}

export function Nav({ enlaces, logo }: EnlaceNavProps) {


    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, [open]);

    return (
        <>
            <nav className="sticky z-99999 flex bg-white dark:bg-black items-center px-4 py-5 shadow-lg justify-between  top-0 left-0">
                <a href="/" className=" mr-30 text-xl font-bold italic">
                    <img src={logo} loading="lazy" className="h-20 w-20 rounded-full" alt="Logo de Miravi.cl" />
                </a>


                <div className="hidden md:flex justify-center items-center">
                    {enlaces.map((e, i) => (
                        <a key={i} className="mx-10" href={e.href}>{e.etiqueta}</a>
                    ))}
                </div>

                <div ref={menuRef} className="md:hidden my-auto">
                    <button
                        onClick={() => setOpen(!open)}
                        type="button"
                        aria-label={open ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={open}
                    >
                        {open ? <Close /> : <Burger />}
                    </button>

                    <div className={`${open ? 'flex flex-col' : 'hidden'} bg-white dark:bg-black/90 w-full shadow-md shadow-gray-500 px-4 py-8 absolute top-30 left-0`}>
                        {enlaces.map((e, i) => (
                            <>
                                <a key={i} className="mx-5 my-5 font-semibold italic hover:text-green-400 transition-all duration-300" href={e.href}>{e.etiqueta}</a>
                                <div className="border-b border-gray-300 dark:border-gray-600 my-2"></div>
                            </>
                        ))}
                    </div>
                </div>
            </nav>
        </>
    )

}
