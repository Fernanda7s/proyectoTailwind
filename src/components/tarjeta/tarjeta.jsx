import './tarjeta.css'

const datos = [
  { palabra: 'Rápido', detalle: 'Carga optimizada con Vite para una experiencia ágil.' },
  { palabra: 'Moderno', detalle: 'Construido con React y Tailwind CSS.' },
  { palabra: 'Responsive', detalle: 'Se adapta a cualquier tamaño de pantalla.' },
]

function Tarjeta() {
  return (
    <div className="flex flex-wrap justify-center gap-8 py-16 px-4">
      {datos.map((item) => (
        <div key={item.palabra} className="tarjeta-flip w-64 h-80">
          <div className="tarjeta-flip-inner">
            {/* Cara frontal: una palabra */}
            <div className="tarjeta-cara tarjeta-frente bg-[#22487a] text-white">
              <span className="text-2xl font-bold">{item.palabra}</span>
            </div>
            {/* Cara trasera: cambia de color */}
            <div className="tarjeta-cara tarjeta-reverso bg-[#fdfbd4] text-[#22487a]">
              <p className="text-center px-4">{item.detalle}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Tarjeta
