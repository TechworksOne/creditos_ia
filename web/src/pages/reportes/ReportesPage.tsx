import { useState } from 'react'

function ReportesPage() {
  const [tipoReporte, setTipoReporte] = useState<'pagos' | 'prestamos'>('pagos')

  const reportePagos = [
    { fecha: '2026-01-19', cliente: 'María González', prestamo: 'PR-001', monto: 'Q625', metodo: 'Efectivo', recibo: 'REC-045' },
    { fecha: '2026-01-18', cliente: 'Carlos Ramírez', prestamo: 'PR-002', monto: 'Q450', metodo: 'Transferencia', recibo: 'REC-044' },
    { fecha: '2026-01-17', cliente: 'Ana Martínez', prestamo: 'PR-003', monto: 'Q800', metodo: 'Efectivo', recibo: 'REC-043' },
    { fecha: '2026-01-16', cliente: 'Luis Fernández', prestamo: 'PR-004', monto: 'Q550', metodo: 'Cheque', recibo: 'REC-042' },
    { fecha: '2026-01-15', cliente: 'Sofia Torres', prestamo: 'PR-005', monto: 'Q375', metodo: 'Efectivo', recibo: 'REC-041' }
  ]

  const reportePrestamos = [
    { id: 'PR-156', fecha: '2026-01-18', cliente: 'Jorge López', monto: 'Q12,000', tasa: '20‰', frecuencia: 'Semanal', estado: 'Activo' },
    { id: 'PR-155', fecha: '2026-01-17', cliente: 'Carmen Ruiz', monto: 'Q8,500', tasa: '20‰', frecuencia: 'Mensual', estado: 'Activo' },
    { id: 'PR-154', fecha: '2026-01-15', cliente: 'Roberto Mora', monto: 'Q15,000', tasa: '18‰', frecuencia: 'Semanal', estado: 'Activo' },
    { id: 'PR-153', fecha: '2026-01-14', cliente: 'Patricia Vega', monto: 'Q6,000', tasa: '22‰', frecuencia: 'Diario', estado: 'Activo' },
    { id: 'PR-152', fecha: '2026-01-12', cliente: 'Miguel Ángel', monto: 'Q20,000', tasa: '20‰', frecuencia: 'Mensual', estado: 'Activo' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Historial y Reportes</h1>
        <p className="text-slate-600 mt-1">Consulta el historial y genera reportes</p>
      </div>

      {/* Toggle Tipo de Reporte */}
      <div className="bg-white rounded-xl border border-slate-200 p-2 inline-flex">
        <button
          onClick={() => setTipoReporte('pagos')}
          className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
            tipoReporte === 'pagos'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Pagos
        </button>
        <button
          onClick={() => setTipoReporte('prestamos')}
          className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
            tipoReporte === 'prestamos'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Préstamos
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Pagos del Mes</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">234</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Monto Cobrado</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">Q145K</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Préstamos Nuevos</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">23</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Monto Prestado</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">Q234K</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Filtros</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select className="px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>Todos los tipos</option>
            <option>Efectivo</option>
            <option>Transferencia</option>
            <option>Cheque</option>
          </select>

          <input
            type="date"
            defaultValue="2026-01-01"
            className="px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <input
            type="date"
            defaultValue="2026-01-31"
            className="px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <select className="px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>Todos los clientes</option>
            <option>María González</option>
            <option>Carlos Ramírez</option>
          </select>
        </div>
        
        <div className="mt-4 flex justify-end">
          <button className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Exportar Excel
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              {tipoReporte === 'pagos' ? (
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Fecha</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Cliente</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Préstamo</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Monto</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Método</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Recibo</th>
                </tr>
              ) : (
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Fecha</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Cliente</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Monto</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Tasa</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Frecuencia</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Estado</th>
                </tr>
              )}
            </thead>
            <tbody className="divide-y divide-slate-200">
              {tipoReporte === 'pagos' ? (
                reportePagos.map((pago, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-slate-600">{pago.fecha}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{pago.cliente}</td>
                    <td className="px-6 py-4 font-mono text-sm text-slate-900">{pago.prestamo}</td>
                    <td className="px-6 py-4 font-semibold text-slate-900">{pago.monto}</td>
                    <td className="px-6 py-4 text-slate-600">{pago.metodo}</td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500">{pago.recibo}</td>
                  </tr>
                ))
              ) : (
                reportePrestamos.map((prestamo) => (
                  <tr key={prestamo.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-mono text-sm font-semibold text-slate-900">{prestamo.id}</td>
                    <td className="px-6 py-4 text-slate-600">{prestamo.fecha}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{prestamo.cliente}</td>
                    <td className="px-6 py-4 font-semibold text-slate-900">{prestamo.monto}</td>
                    <td className="px-6 py-4 text-slate-600">{prestamo.tasa}</td>
                    <td className="px-6 py-4 text-slate-600">{prestamo.frecuencia}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                        {prestamo.estado}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <p className="text-sm text-slate-600">Mostrando <span className="font-semibold">1-5</span> de <span className="font-semibold">234</span> registros</p>
          <div className="flex gap-2">
            <button className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              Anterior
            </button>
            <button className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">1</button>
            <button className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              2
            </button>
            <button className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReportesPage
