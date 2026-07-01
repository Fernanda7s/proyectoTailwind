import { useEffect, useState } from 'react'
import './progreso.css'

function Progreso() {
  const [valor, setValor] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setValor(80), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <p className="mb-2 font-medium text-gray-700">Progreso del proyecto</p>
      <div className="w-full h-5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="progreso-barra h-full bg-[#22487a] rounded-full transition-all duration-[1500ms] ease-out"
          style={{ width: `${valor}%` }}
        />
      </div>
    </div>
  )
}

export default Progreso
