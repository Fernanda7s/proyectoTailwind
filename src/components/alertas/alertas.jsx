const tipos = [
  { tipo: 'Éxito', clases: 'bg-green-100 border-green-500 text-green-700', icono: '✔' },
  { tipo: 'Advertencia', clases: 'bg-yellow-100 border-yellow-500 text-yellow-700', icono: '⚠' },
  { tipo: 'Información', clases: 'bg-blue-100 border-blue-500 text-blue-700', icono: 'ℹ' },
]

function Alertas() {
  return (
    <div className="flex flex-col gap-4 max-w-xl mx-auto py-12 px-4">
      {tipos.map((a) => (
        <div
          key={a.tipo}
          className={`flex items-center gap-3 border-l-4 rounded-md px-4 py-3 shadow-sm ${a.clases}`}
        >
          <span className="text-xl">{a.icono}</span>
          <p className="font-medium">{a.tipo}: este es un mensaje de {a.tipo.toLowerCase()}.</p>
        </div>
      ))}
    </div>
  )
}

export default Alertas
