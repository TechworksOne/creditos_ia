import { useState } from 'react'

interface PagoFormProps {
  isOpen: boolean
  onClose: () => void
  clienteNombre?: string
  prestamoId?: string
}

function PagoForm({ isOpen, onClose, clienteNombre, prestamoId }: PagoFormProps) {
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0])
  const [monto, setMonto] = useState('')
  const [metodoPago, setMetodoPago] = useState('efectivo')
  const [observacion, setObservacion] = useState('')
  const [modoAvanzado, setModoAvanzado] = useState(false)
  const [cuotaSeleccionada, setCuotaSeleccionada] = useState('')

  const cuotasMock = [
    { id: '1', numero: 1, fecha: '2026-01-15', monto: 'Q625', estado: 'Pendiente' },
    { id: '2', numero: 2, fecha: '2026-01-22', monto: 'Q625', estado: 'Pendiente' },
    { id: '3', numero: 3, fecha: '2026-01-29', monto: 'Q625', estado: 'Pendiente' }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Pago registrado:', { 
      fecha, 
      monto, 
      metodoPago, 
      observacion,
      modoAvanzado,
      cuotaSeleccionada: modoAvanzado ? cuotaSeleccionada : 'automático',
      prestamoId 
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-fadeInUp">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Registrar Pago</h2>
            {clienteNombre && (
              <p className="text-sm text-slate-600 mt-1">Cliente: <span className="font-medium">{clienteNombre}</span></p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Fecha */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Fecha del pago
            </label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Monto */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Monto
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">Q</span>
              <input
                type="number"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                placeholder="0.00"
                step="0.01"
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Método de pago */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Método de pago
            </label>
            <select
              value={metodoPago}
              onChange={(e) => setMetodoPago(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="efectivo">Efectivo</option>
              <option value="transferencia">Transferencia bancaria</option>
              <option value="cheque">Cheque</option>
              <option value="deposito">Depósito</option>
            </select>
          </div>

          {/* Aplicación del pago */}
          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Aplicación del pago
            </label>
            
            <div className="space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  checked={!modoAvanzado}
                  onChange={() => setModoAvanzado(false)}
                  className="mt-0.5 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <div className="font-medium text-slate-900">Automático (recomendado)</div>
                  <div className="text-sm text-slate-600">Aplicar a la cuota más antigua pendiente</div>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  checked={modoAvanzado}
                  onChange={() => setModoAvanzado(true)}
                  className="mt-0.5 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <div className="font-medium text-slate-900">Seleccionar cuota</div>
                  <div className="text-sm text-slate-600">Elegir manualmente la cuota a pagar</div>
                </div>
              </label>
            </div>

            {modoAvanzado && (
              <div className="mt-4">
                <select
                  value={cuotaSeleccionada}
                  onChange={(e) => setCuotaSeleccionada(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                  required
                >
                  <option value="">Seleccionar cuota...</option>
                  {cuotasMock.map((cuota) => (
                    <option key={cuota.id} value={cuota.id}>
                      Cuota #{cuota.numero} - {cuota.fecha} - {cuota.monto} ({cuota.estado})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Observación */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Observación (opcional)
            </label>
            <textarea
              value={observacion}
              onChange={(e) => setObservacion(e.target.value)}
              rows={3}
              placeholder="Notas adicionales sobre el pago..."
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/30"
            >
              Registrar Pago
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PagoForm
