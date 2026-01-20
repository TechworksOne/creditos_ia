import { useState } from 'react'
import { Link } from 'react-router-dom'
import PagoForm from '../../components/PagoForm'

function PrestamosPage() {
  const [pagoModalOpen, setPagoModalOpen] = useState(false)
  const [prestamoSeleccionado, setPrestamoSeleccionado] = useState<{ id: string; cliente: string } | null>(null)

  const abrirModalPago = (prestamo: { id: string; cliente: string }) => {
    setPrestamoSeleccionado(prestamo)
    setPagoModalOpen(true)
  }

  const cerrarModalPago = () => {
    setPagoModalOpen(false)
    setPrestamoSeleccionado(null)
  }

  const prestamos = [
    { id: 'PR-001', cliente: 'María González', monto: 'Q15,000', cuotas: '12/24', proxPago: '2026-02-15', saldo: 'Q8,500', estado: 'Al día' },
    { id: 'PR-002', cliente: 'Carlos Ramírez', monto: 'Q8,500', cuotas: '6/12', proxPago: '2026-02-10', saldo: 'Q4,800', estado: 'Al día' },
    { id: 'PR-003', cliente: 'Ana Martínez', monto: 'Q12,000', cuotas: '0/18', proxPago: '2026-02-01', saldo: 'Q12,000', estado: 'Pendiente' },
    { id: 'PR-004', cliente: 'Luis Fernández', monto: 'Q20,000', cuotas: '18/36', proxPago: '2026-02-20', saldo: 'Q11,200', estado: 'Al día' },
    { id: 'PR-005', cliente: 'Sofia Torres', monto: 'Q6,500', cuotas: '8/12', proxPago: '2026-01-25', saldo: 'Q2,800', estado: 'Mora' },
    { id: 'PR-006', cliente: 'Pedro Sánchez', monto: 'Q9,800', cuotas: '10/24', proxPago: '2026-02-12', saldo: 'Q6,100', estado: 'Al día' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Préstamos</h1>
          <p className="text-slate-600 mt-1">Administra todos los préstamos activos</p>
        </div>
        <Link
          to="/prestamos/nuevo"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-600/40"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Nuevo Préstamo
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Préstamos Activos</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">156</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Capital Prestado</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">Q1.2M</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Saldo Pendiente</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">Q487K</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">En Mora</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">12</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Buscar por ID o cliente..."
                className="pl-10 pr-4 py-2.5 w-full border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <select className="px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Todos los estados</option>
            <option>Al día</option>
            <option>Pendiente</option>
            <option>Mora</option>
          </select>
          <select className="px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Ordenar por fecha</option>
            <option>Ordenar por monto</option>
            <option>Ordenar por cliente</option>
          </select>
        </div>
      </div>

      {/* Loans Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Monto</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Cuotas</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Próx. Pago</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Saldo</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {prestamos.map((prestamo) => (
                <tr key={prestamo.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm font-semibold text-slate-900">{prestamo.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-semibold">
                        {prestamo.cliente.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium text-slate-900">{prestamo.cliente}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-900 font-semibold">{prestamo.monto}</td>
                  <td className="px-6 py-4 text-slate-600 font-mono text-sm">{prestamo.cuotas}</td>
                  <td className="px-6 py-4 text-slate-600">{prestamo.proxPago}</td>
                  <td className="px-6 py-4 text-slate-900 font-semibold">{prestamo.saldo}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                      prestamo.estado === 'Al día' ? 'bg-green-100 text-green-700' :
                      prestamo.estado === 'Pendiente' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {prestamo.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => abrirModalPago({ id: prestamo.id, cliente: prestamo.cliente })}
                        className="px-3 py-1.5 bg-green-50 text-green-700 hover:bg-green-100 font-medium text-sm rounded-lg transition-colors"
                      >
                        Registrar pago
                      </button>
                      <Link 
                        to={`/prestamos/${prestamo.id}`}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                      >
                        Ver detalle →
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <p className="text-sm text-slate-600">Mostrando <span className="font-semibold">1-6</span> de <span className="font-semibold">156</span> préstamos</p>
          <div className="flex gap-2">
            <button className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              Anterior
            </button>
            <button className="px-3 py-2 bg-blue-600 border border-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-colors">
              1
            </button>
            <button className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              2
            </button>
            <button className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              Siguiente
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Pago */}
      <PagoForm
        isOpen={pagoModalOpen}
        onClose={cerrarModalPago}
        clienteNombre={prestamoSeleccionado?.cliente}
        prestamoId={prestamoSeleccionado?.id}
      />
    </div>
  )
}

export default PrestamosPage
