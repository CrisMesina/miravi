import { Maps } from "./components/Maps"
import { FAQ } from "./sections/FAQ"
import { Clientes } from "./sections/Clientes"
import { Nav } from "./components/Nav"
import { WhatsAppButton } from "./components/WhatsAppButton"
import { Hero } from "./sections/Hero"
import { Redes } from "./sections/Redes"
import { Services } from "./sections/Services"
import { Footer } from "./sections/Footer"

const enlaces = [
  { etiqueta: "Inicio", href: "#inicio" },
  { etiqueta: "Nosotros", href: "#nosotros" },
  { etiqueta: "Clientes", href: "#clientes" },
  { etiqueta: "Redes", href: "#redes" },
  { etiqueta: "FAQ", href: "#faq" }
]


function App() {


  return (
    <>
      <Nav enlaces={enlaces} logo="Miravi" />

      <Hero />
      <Services />
      <Redes />
      <Clientes />
      <FAQ />
      <Maps />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
