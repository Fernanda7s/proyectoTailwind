
function Header() {
  return (
    <header className="flex flex-col items-center gap-4 bg-slate-800 px-6 py-6 text-white md:flex-row md:justify-between">
      <h1 className="text-2xl font-bold">Tailwind<span className="text-cyan-500">CSS</span></h1>
      <nav className='flex flex-wrap justify-center gap-4'>
        <a href='#' className="transition hover:text-red-400">Imagenes</a>
        <a href='#' className="transition hover:text-red-400">Barra</a>
        <a href='#' className="transition hover:text-red-400">Tarjeta</a>
        <a href='#' className="transition hover:text-red-400">Iconos</a>
      </nav>
    </header>
  )
}

export default Header
