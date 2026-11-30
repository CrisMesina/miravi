import { Servicios } from '../components/Servicios';

export function Services() {


    const servicios = [
        { etiqueta: "Servicio 1", src: "https://neliosoftware.com/es/wp-content/uploads/sites/3/2018/07/aziz-acharki-549137-unsplash-1200x775.jpg" },
        { etiqueta: "Servicio 1", src: "https://neliosoftware.com/es/wp-content/uploads/sites/3/2018/07/aziz-acharki-549137-unsplash-1200x775.jpg" },
        { etiqueta: "Servicio 1", src: "https://neliosoftware.com/es/wp-content/uploads/sites/3/2018/07/aziz-acharki-549137-unsplash-1200x775.jpg" }
    ]

    return (

        <>
            <Servicios imagenes={servicios} />
        </>

    )


}