import Barra from './components/barra/barra.jsx'
import Tarjeta from './components/tarjeta/tarjeta.jsx'
import Iconos from './components/iconos/iconos.jsx'
import Botones from './components/botones/botones.jsx'
import Alertas from './components/alertas/alertas.jsx'
import Progreso from './components/progreso/progreso.jsx'

function App() {
  return (
    <>
      <Barra />

      {/* Espacio para no quedar tapado por el menú fijo */}
      <main className="pt-24">
        <section className="bg-gray-50 py-10">
          <h2 className="text-center text-2xl font-bold mb-4 text-purple-700">Tarjetas</h2>
          <Tarjeta />
        </section>

        <section className="py-10">
          <h2 className="text-center text-2xl font-bold mb-4 text-purple-700">Botones</h2>
          <Botones />
        </section>

        <section className="bg-gray-50 py-10">
          <h2 className="text-center text-2xl font-bold mb-4 text-purple-700">Alertas</h2>
          <Alertas />
        </section>

        <section className="py-10">
          <h2 className="text-center text-2xl font-bold mb-4 text-purple-700">Barra de progreso</h2>
          <Progreso />
        </section>

        <section className="bg-gray-50 py-10">
          <h2 className="text-center text-2xl font-bold mb-4 text-purple-700">Redes sociales</h2>
          <Iconos />
        </section>
      </main>
    </>
  )
}

export default App
