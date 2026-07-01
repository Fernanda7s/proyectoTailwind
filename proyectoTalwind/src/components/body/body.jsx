function Body() {
  return (
    <main className="bg-slate-50">
      {/* Hero */}
      <section className="flex flex-col items-center text-center gap-4 px-6 py-16 bg-sky-700 text-white">
        <h2 className="text-3xl md:text-4xl font-bold">Cuidamos tu salud, siempre</h2>
        <p className="max-w-xl text-sky-100">
          Atención médica de calidad, con especialistas y tecnología a tu disposición las 24 horas.
        </p>
        <button className="mt-2 bg-white text-sky-700 font-semibold px-6 py-2 rounded-full hover:bg-sky-100 transition">
          Agendar cita
        </button>
      </section>

      {/* Especialidades */}
      <section className="px-6 py-12 max-w-5xl mx-auto">
        <h3 className="text-2xl font-bold text-slate-800 text-center mb-8">
          Nuestras especialidades
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { titulo: "Cardiología", desc: "Diagnóstico y tratamiento del corazón." },
            { titulo: "Pediatría", desc: "Cuidado especializado para niños." },
            { titulo: "Traumatología", desc: "Tratamiento de huesos y articulaciones." },
          ].map((esp) => (
            <div
              key={esp.titulo}
              className="bg-white rounded-xl shadow p-6 border border-slate-100 hover:bg-sky-700 hover:shadow-lg transition-colors duration-300 group cursor-pointer"
            >
              <h4 className="text-lg font-semibold text-sky-700 group-hover:text-white mb-2 transition-colors duration-300">
                {esp.titulo}
              </h4>
              <p className="text-slate-600 group-hover:text-sky-100 text-sm transition-colors duration-300">
                {esp.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Body