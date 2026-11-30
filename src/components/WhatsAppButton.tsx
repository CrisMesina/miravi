import { WhatsApp } from "../assets/icons/WhatsApp";





const wts = "https://wa.me/56979165611?text=Hola!%20Quiero%20hacerles%20un%20pedido."

export function WhatsAppButton() {
    return (
        <>

            <div
                className="fixed flex items-center justify-center bottom-5 right-5 
                    w-15 p-1 h-15
                    rounded-full shadow-lg bg-green-400
                    hover:-translate-y-1 transition-all duration-300 hover:shadow-green-300">
                <a
                    href={wts}
                    target="blank"
                    className="rounded-full p-2"
                >
                    <WhatsApp />
                </a>
            </div>

        </>
    )
}