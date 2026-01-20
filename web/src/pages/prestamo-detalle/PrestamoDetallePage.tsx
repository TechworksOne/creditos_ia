import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import PagoForm from '../../components/PagoForm'

function PrestamoDetallePage() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState<'cuotas' | 'pagos' | 'adjuntos' | 'resumen'>('cuotas')
  const [pagoModalOpen, setPagoModalOpen] = useState(false)

  const prestamo = {
    id: id || 'PR-001',
    cliente: 'María González',
    monto: 'Q15,000',
    tasa: '20‰',
    frecuencia: 'Semanal',
    fecha: '2025-10-15',
    saldo: 'Q8,500',
    estado: 'Activo'
  }

  const cuotas = [
    { numero: 1, fecha: '2025-10-22', monto: 'Q625', estado: 'Pagada', fechaPago: '2025-10-22' },
    { numero: 2, fecha: '2025-10-29', monto: 'Q625', estado: 'Pagada', fechaPago: '2025-10-29' },
    { numero: 3, fecha: '2025-11-05', monto: 'Q625', estado: 'Pagada', fechaPago: '2025-11-06' },
    { numero: 4, fecha: '2026-01-26', monto: 'Q625', estado: 'Pendiente' },
    { numero: 5, fecha: '2026-02-02', monto: 'Q625', estado: 'Pendiente' }
  ]

  const pagos = [
    { fecha: '2026-01-19', monto: 'Q625', metodo: 'Efectivo', cuota: 3, recibo: 'REC-045' },
    { fecha: '2026-01-05', monto: 'Q625', metodo: 'Transferencia', cuota: 2, recibo: 'REC-038' },
    { fecha: '2025-12-15', monto: 'Q625', metodo: 'Efectivo', cuota: 1, recibo: 'REC-029' }
  ]

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <Link to="/prestamos" className="hover:text-blue-600">Préstamos</Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-900 font-medium">{prestamo.id}</span>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl md:text-3xl font-bold">Préstamo {prestamo.id}</h1>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                {prestamo.estado}
              </span>
            </div>
            <p className="text-blue-100 text-lg">Cliente: {prestamo.cliente}</p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-blue-200 text-xs uppercase tracking-wide">Monto</p>
                <p className="text-xl font-bold">{prestamo.monto}</p>
              </div>
              <div>
                <p className="text-blue-200 text-xs uppercase tracking-wide">Saldo</p>
                <p className="text-xl font-bold">{prestamo.saldo}</p>
              </div>
              <div>
                <p className="text-blue-200 text-xs uppercase tracking-wide">Tasa</p>
                <p className="text-xl font-bold">{prestamo.tasa}</p>
              </div>
              <div>
                <p className="text-blue-200 text-xs uppercase tracking-wide">Frecuencia</p>
                <p className="text-xl font-bold">{prestamo.frecuencia}</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => setPagoModalOpen(true)}
            className="px-6 py-3 bg-white text-green-600 hover:bg-green-50 font-bold rounded-lg shadow-lg transition-all flex items-center gap-2 justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Registrar Pago
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="border-b border-slate-200 flex overflow-x-auto">
          <button
            onClick={() => setActiveTab('cuotas')}
            className={`px-6 py-4 font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'cuotas'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Cuotas
          </button>
          <button
            onClick={() => setActiveTab('pagos')}
            className={`px-6 py-4 font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'pagos'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pagos
          </button>
          <button
            onClick={() => setActiveTab('adjuntos')}
            className={`px-6 py-4 font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'adjuntos'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Adjuntos
          </button>
          <button
            onClick={() => setActiveTab('resumen')}
            className={`px-6 py-4 font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'resumen'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Resumen
          </button>
        </div>

        <div className="p-6">
          {/* Tab: Cuotas */}
          {activeTab === 'cuotas' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">#</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Fecha</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Monto</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Estado</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Fecha Pago</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {cuotas.map((cuota) => (
                    <tr key={cuota.numero} className="hover:bg-slate-50">
                      <td className="px-4 py-4 font-semibold text-slate-900">{cuota.numero}</td>
                      <td className="px-4 py-4 text-slate-600">{cuota.fecha}</td>
                      <td className="px-4 py-4 font-semibold text-slate-900">{cuota.monto}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                          cuota.estado === 'Pagada' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {cuota.estado}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-slate-600">{cuota.fechaPago || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab: Pagos */}
          {activeTab === 'pagos' && (
            <div className="space-y-4">
              {pagos.map((pago, idx) => (
                <div key={idx} className="p-5 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-bold text-xl text-slate-900">{pago.monto}</span>
                        <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                          {pago.metodo}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">Aplicado a Cuota #{pago.cuota}</p>
                      <p className="text-sm text-slate-500">Recibo: {pago.recibo}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">{pago.fecha}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab: Adjuntos */}
          {activeTab === 'adjuntos' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                  <svg className="w-16 h-16 mx-auto text-slate-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-slate-600 font-medium">Foto de garantía</p>
                  <p className="text-sm text-slate-500 mt-1">garantia.jpg</p>
                </div>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                  <svg className="w-16 h-16 mx-auto text-slate-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-slate-600 font-medium">Foto adicional</p>
                  <p className="text-sm text-slate-500 mt-1">adicional.jpg</p>
                </div>
              </div>
            </div>
          )}

          {/* Tab: Resumen */}
          {activeTab === 'resumen' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Información General</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Cliente</p>
                    <p className="font-semibold text-slate-900">{prestamo.cliente}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Fecha de préstamo</p>
                    <p className="font-semibold text-slate-900">{prestamo.fecha}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Frecuencia</p>
                    <p className="font-semibold text-slate-900">{prestamo.frecuencia}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Tasa de interés</p>
                    <p className="font-semibold text-slate-900">{prestamo.tasa}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Resumen Financiero</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="text-slate-600">Monto prestado</span>
                    <span className="font-semibold text-slate-900">{prestamo.monto}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="text-slate-600">Total pagado</span>
                    <span className="font-semibold text-green-600">Q6,500</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="text-slate-600">Saldo pendiente</span>
                    <span className="font-semibold text-blue-600">{prestamo.saldo}</span>
                  </div>
                  <div className="flex justify-between py-3 bg-slate-50 rounded-lg px-4">
                    <span className="font-semibold text-slate-900">Progreso</span>
                    <span className="font-semibold text-slate-900">43%</span>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 h-3 rounded-full" style={{ width: '43%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal de Pago */}
      <PagoForm
        isOpen={pagoModalOpen}
        onClose={() => setPagoModalOpen(false)}
        clienteNombre={prestamo.cliente}
        prestamoId={prestamo.id}
      />
    </div>
  )
}

export default PrestamoDetallePage
