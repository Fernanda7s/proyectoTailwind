import { useState, useEffect } from 'react'
import im1 from '../../assets/im1.jpg'
import im2 from '../../assets/im2.jpg'
import im3 from '../../assets/im3.jpg'
import im4 from '../../assets/im4.jpg'

const fotos = [
  { id: 1, url: im1 },
  { id: 2, url: im2 },
  { id: 3, url: im3 },
  { id: 4, url: im4 },
]

function Imagenes() {
  const [actual, setActual] = useState(0)

  useEffect(() => {
    const intervalo = setInterval(() => {
      setActual((prev) => (prev === fotos.length - 1 ? 0 : prev + 1))
    }, 2500)
    return () => clearInterval(intervalo)
  }, [])

  return (
    <section className="px-6 py-12 max-w-5xl mx-auto">
      <h3 className="text-2xl font-bold text-slate-800 text-center mb-8">
        Nuestras instalaciones
      </h3>

      <div className="overflow-hidden rounded-xl shadow-lg">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${actual * 100}%)` }}
        >
          {fotos.map((foto) => (
            <img
              key={foto.id}
              src={foto.url}
              alt="Instalación del hospital"
              className="min-w-full h-64 object-cover"
            />
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-3 mt-4">
        {fotos.map((foto, i) => (
          <button
            key={foto.id}
            onClick={() => setActual(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i === actual ? "bg-sky-600" : "bg-slate-300"
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Imagenes