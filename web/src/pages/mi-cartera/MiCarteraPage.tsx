import { useState } from 'react'

function MiCarteraPage() {
  const [capital, setCapital] = useState('850000')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Mi Cartera</h1>
        <p className="text-slate-600 mt-1">Gestiona tu capital y monitorea tu cartera</p>
      </div>

      {/* Capital Disponible */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white">
        <h2 className="text-xl font-semibold mb-4 text-blue-100">Capital Disponible</h2>
        <div className="flex items-center gap-3">
          <span className="text-4xl font-bold">Q</span>
          <input
            type="text"
            value={capital}
            onChange={(e) => setCapital(e.target.value.replace(/[^0-9]/g, ''))}
            className="text-5xl font-bold bg-transparent border-b-4 border-white/30 focus:border-white outline-none w-full max-w-md"
          />
        </div>
        <p className="text-blue-100 mt-4">Capital para nuevos préstamos</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-sm text-slate-600 font-medium mb-1">Total Prestado</p>
          <p className="text-3xl font-bold text-slate-900">Q1.2M</p>
          <p className="text-sm text-green-600 font-semibold mt-2">+12.5% vs mes anterior</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-sm text-slate-600 font-medium mb-1">Total por Cobrar</p>
          <p className="text-3xl font-bold text-slate-900">Q487K</p>
          <p className="text-sm text-slate-500 mt-2">En 156 préstamos activos</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
          <p className="text-sm text-slate-600 font-medium mb-1">Ganancia Esperada</p>
          <p className="text-3xl font-bold text-slate-900">Q246K</p>
          <p className="text-sm text-purple-600 font-semibold mt-2">20% de rentabilidad</p>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Distribución de Capital</h3>
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-lg">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
              </svg>
              <p className="text-slate-600 font-medium">Gráfico de pastel</p>
              <p className="text-sm text-slate-500">Disponible: 41% | Prestado: 59%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Evolución Mensual</h3>
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-lg">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
              <p className="text-slate-600 font-medium">Gráfico de líneas</p>
              <p className="text-sm text-slate-500">Últimos 6 meses</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Estadísticas Rápidas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-2xl font-bold text-slate-900">156</p>
            <p className="text-sm text-slate-600 mt-1">Préstamos activos</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">89</p>
            <p className="text-sm text-slate-600 mt-1">Clientes</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">20‰</p>
            <p className="text-sm text-slate-600 mt-1">Tasa promedio</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600">Q45K</p>
            <p className="text-sm text-slate-600 mt-1">Cobros hoy</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MiCarteraPage
