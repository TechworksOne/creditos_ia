import { Link, useParams } from 'react-router-dom'

function HistorialClientePage() {
  const { id } = useParams()

  const cliente = {
    nombre: 'María González',
    dpi: '2345 67890 1234',
    telefono: '5555-1234',
    direccion: 'Zona 1, Ciudad de Guatemala',
    email: 'maria@email.com'
  }

  const prestamos = [
    { id: 'PR-001', fecha: '2025-02-15', monto: 'Q15,000', saldo: 'Q8,500', cuotas: '12/24', estado: 'Activo' },
    { id: 'PR-012', fecha: '2024-08-10', monto: 'Q10,000', saldo: 'Q0', cuotas: '18/18', estado: 'Completado' },
    { id: 'PR-045', fecha: '2024-03-20', monto: 'Q8,000', saldo: 'Q0', cuotas: '12/12', estado: 'Completado' }
  ]

  const historialPagos = [
    { fecha: '2026-01-19', prestamo: 'PR-001', cuota: 3, monto: 'Q625', metodo: 'Efectivo', recibo: 'REC-045' },
    { fecha: '2026-01-05', prestamo: 'PR-001', cuota: 2, monto: 'Q625', metodo: 'Transferencia', recibo: 'REC-038' },
    { fecha: '2025-12-15', prestamo: 'PR-001', cuota: 1, monto: 'Q625', metodo: 'Efectivo', recibo: 'REC-029' },
    { fecha: '2025-02-28', prestamo: 'PR-012', cuota: 18, monto: 'Q556', metodo: 'Efectivo', recibo: 'REC-001' },
    { fecha: '2025-01-31', prestamo: 'PR-012', cuota: 17, monto: 'Q556', metodo: 'Transferencia', recibo: 'REC-002' }
  ]

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <Link to="/clientes" className="hover:text-blue-600">Clientes</Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-900 font-medium">{cliente.nombre}</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{cliente.nombre}</h1>
          <p className="text-slate-600 mt-1">Historial completo del cliente</p>
        </div>
        <Link
          to={`/prestamos/nuevo?clienteId=${id}`}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-lg transition-all shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Nuevo Préstamo
        </Link>
      </div>

      {/* Client Info Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {cliente.nombre.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">DPI</p>
              <p className="font-semibold text-slate-900">{cliente.dpi}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Teléfono</p>
              <p className="font-semibold text-slate-900">{cliente.telefono}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Email</p>
              <p className="font-semibold text-slate-900">{cliente.email}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Dirección</p>
              <p className="font-semibold text-slate-900">{cliente.direccion}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Total Prestado</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">Q33,000</p>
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
              <p className="text-sm text-slate-600 font-medium">Saldo Actual</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">Q8,500</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Préstamos</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">3</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Total Pagado</p>
              <p className="text-2xl font-bold text-green-600 mt-1">Q24,500</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Préstamos Realizados */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Préstamos Realizados</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Fecha</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Monto</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Saldo</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Cuotas</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {prestamos.map((prestamo) => (
                <tr key={prestamo.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-sm font-semibold text-slate-900">{prestamo.id}</td>
                  <td className="px-6 py-4 text-slate-600">{prestamo.fecha}</td>
                  <td className="px-6 py-4 font-semibold text-slate-900">{prestamo.monto}</td>
                  <td className="px-6 py-4 font-semibold text-blue-600">{prestamo.saldo}</td>
                  <td className="px-6 py-4 font-mono text-sm text-slate-600">{prestamo.cuotas}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                      prestamo.estado === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {prestamo.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/prestamos/${prestamo.id}`}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      Ver detalle →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Historial de Pagos */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Historial de Pagos</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Fecha</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Préstamo</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Cuota</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Monto</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Método</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Recibo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {historialPagos.map((pago, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-600">{pago.fecha}</td>
                  <td className="px-6 py-4 font-mono text-sm text-slate-900">{pago.prestamo}</td>
                  <td className="px-6 py-4 text-slate-600">#{pago.cuota}</td>
                  <td className="px-6 py-4 font-semibold text-slate-900">{pago.monto}</td>
                  <td className="px-6 py-4 text-slate-600">{pago.metodo}</td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{pago.recibo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default HistorialClientePage
