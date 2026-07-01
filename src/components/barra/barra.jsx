import { useEffect, useState } from 'react'
import './barra.css'

const links = ['Inicio', 'Servicios', 'Galería', 'Nosotros', 'Contacto']

function Barra() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Menú fijo (fixed). Cambia de color al hacer scroll */}
      <header
        className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 transition-colors duration-500 ${
          scrolled
            ? 'bg-[#22487a]/95 shadow-lg backdrop-blur'
            : 'bg-transparent'
        }`}
      >
        <span
          className={`text-xl font-bold transition-colors duration-500 ${
            scrolled ? 'text-white' : 'text-[#22487a]'
          }`}
        >
          Logo
        </span>

        {/* Menú horizontal, con línea animada al pasar el mouse */}
        <nav className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className={`barra-link relative pb-1 font-medium transition-colors duration-300 ${
                scrolled ? 'text-white' : 'text-gray-700'
              } hover:text-sky-300`}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Botón hamburguesa para móvil */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          aria-label="Abrir menú"
        >
          <span className={`w-7 h-0.5 ${scrolled ? 'bg-white' : 'bg-[#22487a]'}`} />
          <span className={`w-7 h-0.5 ${scrolled ? 'bg-white' : 'bg-[#22487a]'}`} />
          <span className={`w-7 h-0.5 ${scrolled ? 'bg-white' : 'bg-[#22487a]'}`} />
        </button>
      </header>

      {/* Fondo oscuro al abrir el menú lateral */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Menú lateral: entra deslizándose desde la izquierda */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#22487a] z-50 transform transition-transform duration-500 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-white text-2xl m-4 cursor-pointer"
          aria-label="Cerrar menú"
        >
          ✕
        </button>
        <nav className="flex flex-col gap-6 px-6 mt-4">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="barra-link relative pb-1 text-white font-medium w-fit hover:text-sky-300 transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Barra
