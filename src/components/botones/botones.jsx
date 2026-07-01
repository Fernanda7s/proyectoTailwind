import { useState } from 'react'

function Boton({ texto }) {
  const [activo, setActivo] = useState(false)

  return (
    <button
      type="button"
      onClick={() => setActivo((v) => !v)}
      className={`px-6 py-3 rounded-xl font-semibold text-white cursor-pointer
        transition-all duration-300 ease-out
        hover:scale-110 hover:-translate-y-1 hover:shadow-xl
        ${activo ? 'bg-green-500 hover:bg-green-600' : 'bg-[#22487a] hover:bg-sky-400'}`}
    >
      {texto}
    </button>
  )
}

function Botones() {
  return (
    <div className="flex flex-wrap gap-6 justify-center py-12">
      <Boton texto="Empezar" />
      <Boton texto="Saber más" />
      <Boton texto="Contactar" />
    </div>
  )
}

export default Botones
