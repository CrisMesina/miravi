import { Servicios, type Service } from '../components/Servicios';

export function Services() {
    const imagenesDeEjemplo = [
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85",
        "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85",
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    ];

    const crearProductosDeEjemplo = (servicio: string) =>
        imagenesDeEjemplo.map((src, index) => ({
            nombre: `Producto ${index + 1} de ${servicio}`,
            src,
        }));

    const servicios: Service[] = [
        {
            etiqueta: "Servicio 1",
            src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85",
            productos: crearProductosDeEjemplo("Servicio 1"),
        },
        {
            etiqueta: "Servicio 2",
            src: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1200&q=85",
            productos: crearProductosDeEjemplo("Servicio 2"),
        },
        {
            etiqueta: "Servicio 3",
            src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85",
            productos: crearProductosDeEjemplo("Servicio 3"),
        },
        {
            etiqueta: "Servicio 4",
            src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85",
            productos: crearProductosDeEjemplo("Servicio 4"),
        }
    ];

    return (
        <Servicios servicios={servicios} />
    );
}