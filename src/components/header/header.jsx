
function Header() {
  return (
    <header className="flex items-center justify between bg-slate-800 px-8 py-4 text-white">
      <h1 className="text-2xl font-bold">Tailwind<span className="text-cyan-500">CSS</span></h1>
      <nav className='ml-auto hidden gap-6 md:flex'>
        <a href='#' className="transition hover:text-red-400">Imagenes</a>
        <a href='#' className="transition hover:text-red-400">Barra</a>
        <a href='#' className="transition hover:text-red-400">Tarjeta</a>
        <a href='#' className="transition hover:text-red-400">Iconos</a>
      </nav>
    </header>
  )
}

export default Header
