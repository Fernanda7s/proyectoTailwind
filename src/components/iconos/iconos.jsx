const redes = [
  { nombre: 'GitHub', icono: 'github-icon', color: 'hover:text-gray-900 hover:bg-gray-200', url: 'https://github.com' },
  { nombre: 'Discord', icono: 'discord-icon', color: 'hover:text-indigo-600 hover:bg-indigo-100', url: 'https://discord.com' },
  { nombre: 'X', icono: 'x-icon', color: 'hover:text-black hover:bg-gray-100', url: 'https://x.com' },
  { nombre: 'Bluesky', icono: 'bluesky-icon', color: 'hover:text-sky-500 hover:bg-sky-100', url: 'https://bsky.app' },
]

function Iconos() {
  return (
    <div className="flex justify-center gap-6 py-10">
      {redes.map((red) => (
        <a
          key={red.nombre}
          href={red.url}
          target="_blank"
          rel="noreferrer"
          aria-label={red.nombre}
          className={`p-3 rounded-full text-gray-500 bg-white transition-all duration-300 ease-out transform hover:scale-125 ${red.color}`}
        >
          <svg className="w-7 h-7" role="presentation" aria-hidden="true">
            <use href={`/icons.svg#${red.icono}`}></use>
          </svg>
        </a>
      ))}
    </div>
  )
}

export default Iconos
