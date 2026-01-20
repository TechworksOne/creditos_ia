import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ClienteForm from '../../components/ClienteForm'

function NuevoPrestamoPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const clienteIdPreseleccionado = searchParams.get('clienteId')

  const [step, setStep] = useState(1)
  const [clienteModalOpen, setClienteModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [clienteSeleccionado, setClienteSeleccionado] = useState<any>(null)
  
  // Step 2 - Datos del préstamo
  const [monto, setMonto] = useState('')
  const [tasa, setTasa] = useState('20')
  const [frecuencia, setFrecuencia] = useState<'diario' | 'semanal' | 'mensual'>('semanal')
  const [observaciones, setObservaciones] = useState('')
  
  // Step 3 - Adjuntos
  const [fotoGarantia, setFotoGarantia] = useState<File | null>(null)
  const [fotoAdicional, setFotoAdicional] = useState<File | null>(null)

  const clientesMock = [
    { id: '1', nombre: 'María González', dpi: '2345 67890 1234', telefono: '5555-1234' },
    { id: '2', nombre: 'Carlos Ramírez', dpi: '2345 67890 1235', telefono: '5555-5678' },
    { id: '3', nombre: 'Ana Martínez', dpi: '2345 67890 1236', telefono: '5555-9012' }
  ]

  const clientesFiltrados = clientesMock.filter(c =>
    c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.dpi.includes(searchTerm)
  )

  const handleClienteCreado = (cliente: any) => {
    setClienteSeleccionado({ id: 'nuevo', ...cliente })
    setClienteModalOpen(false)
  }

  const handleSubmit = () => {
    console.log('Préstamo creado:', {
      cliente: clienteSeleccionado,
      monto,
      tasa,
      frecuencia,
      observaciones,
      fotoGarantia: fotoGarantia?.name,
      fotoAdicional: fotoAdicional?.name
    })
    navigate('/prestamos')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Nuevo Préstamo</h1>
        <p className="text-slate-600 mt-1">Completa los siguientes pasos para crear un préstamo</p>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                1
              </div>
              <div className="hidden sm:block">
                <p className={`font-semibold ${step >= 1 ? 'text-blue-600' : 'text-slate-600'}`}>Cliente</p>
                <p className="text-xs text-slate-500">Selecciona o crea</p>
              </div>
            </div>
          </div>
          <div className={`flex-1 h-1 ${step >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`} />
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                2
              </div>
              <div className="hidden sm:block">
                <p className={`font-semibold ${step >= 2 ? 'text-blue-600' : 'text-slate-600'}`}>Préstamo</p>
                <p className="text-xs text-slate-500">Datos financieros</p>
              </div>
            </div>
          </div>
          <div className={`flex-1 h-1 ${step >= 3 ? 'bg-blue-600' : 'bg-slate-200'}`} />
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                3
              </div>
              <div className="hidden sm:block">
                <p className={`font-semibold ${step >= 3 ? 'text-blue-600' : 'text-slate-600'}`}>Adjuntos</p>
                <p className="text-xs text-slate-500">Fotografías</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step 1: Seleccionar Cliente */}
      {step === 1 && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Seleccionar Cliente</h2>
            <button
              onClick={() => setClienteModalOpen(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              + Crear Cliente
            </button>
          </div>

          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Buscar por nombre o DPI..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 w-full border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {clientesFiltrados.map((cliente) => (
              <div
                key={cliente.id}
                onClick={() => setClienteSeleccionado(cliente)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  clienteSeleccionado?.id === cliente.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                      {cliente.nombre.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{cliente.nombre}</p>
                      <p className="text-sm text-slate-600">DPI: {cliente.dpi}</p>
                      <p className="text-sm text-slate-600">Tel: {cliente.telefono}</p>
                    </div>
                  </div>
                  {clienteSeleccionado?.id === cliente.id && (
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!clienteSeleccionado}
            className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-semibold rounded-lg transition-colors disabled:cursor-not-allowed"
          >
            Continuar
          </button>
        </div>
      )}

      {/* Step 2: Datos del Préstamo */}
      {step === 2 && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Datos del Préstamo</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Monto a prestar *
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

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Tasa de interés (por mil) *
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={tasa}
                  onChange={(e) => setTasa(e.target.value)}
                  placeholder="20"
                  step="0.1"
                  className="w-full px-4 pr-10 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">‰</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Frecuencia de cuota *
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setFrecuencia('diario')}
                className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                  frecuencia === 'diario'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Diario
              </button>
              <button
                type="button"
                onClick={() => setFrecuencia('semanal')}
                className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                  frecuencia === 'semanal'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Semanal
              </button>
              <button
                type="button"
                onClick={() => setFrecuencia('mensual')}
                className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                  frecuencia === 'mensual'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Mensual
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Observaciones
            </label>
            <textarea
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              rows={4}
              placeholder="Notas adicionales sobre el préstamo..."
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
            >
              Atrás
            </button>
            <button
              onClick={() => setStep(3)}
              className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              Continuar
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Adjuntos */}
      {step === 3 && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Adjuntos</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Foto de garantía
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFotoGarantia(e.target.files?.[0] || null)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {fotoGarantia && (
                <p className="mt-2 text-sm text-green-600 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {fotoGarantia.name}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Fotografía adicional
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFotoAdicional(e.target.files?.[0] || null)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {fotoAdicional && (
                <p className="mt-2 text-sm text-green-600 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {fotoAdicional.name}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setStep(2)}
              className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
            >
              Atrás
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-lg transition-all shadow-lg shadow-green-500/30"
            >
              Guardar Préstamo
            </button>
          </div>
        </div>
      )}

      {/* Modal de Cliente */}
      <ClienteForm
        isOpen={clienteModalOpen}
        onClose={() => setClienteModalOpen(false)}
        onClienteCreado={handleClienteCreado}
      />
    </div>
  )
}

export default NuevoPrestamoPage
