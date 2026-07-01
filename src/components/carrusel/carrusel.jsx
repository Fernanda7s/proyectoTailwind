import { useState } from 'react'
import car1 from '../../assets/m12.jpg'
import car2 from '../../assets/m11.jpg'
import car3 from '../../assets/m13.jpg'

const slides = [
  { id: 1, texto: "Quirófanos equipados con tecnología de punta", img: car1 },
  { id: 2, texto: "Personal médico altamente capacitado", img: car2 },
  { id: 3, texto: "Atención de urgencias las 24 horas", img: car3 },
]

function Carrusel() {
  const [actual, setActual] = useState(0)

  const anterior = () =>
    setActual((prev) => (prev === 0 ? slides.length - 1 : prev - 1))

  const siguiente = () =>
    setActual((prev) => (prev === slides.length - 1 ? 0 : prev + 1))

  return (
    <div className="relative max-w-3xl mx-auto my-10 px-4">
      <div className="overflow-hidden rounded-xl shadow-lg">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${actual * 100}%)` }}
        >
          {slides.map((s) => (
            <div key={s.id} className="relative min-w-full h-56">
              <img src={s.img} alt={s.texto} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center px-8">
                <p className="text-xl font-medium text-white text-center">{s.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={anterior}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-sky-700 rounded-full w-9 h-9 flex items-center justify-center shadow"
      >
        ‹
      </button>
      <button
        onClick={siguiente}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-sky-700 rounded-full w-9 h-9 flex items-center justify-center shadow"
      >
        ›
      </button>

      <div className="flex justify-center gap-2 mt-4">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setActual(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i === actual ? "bg-sky-600" : "bg-slate-300"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default Carrusel