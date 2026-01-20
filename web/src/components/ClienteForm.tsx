import { useState } from 'react'

interface ClienteFormProps {
  isOpen: boolean
  onClose: () => void
  onClienteCreado?: (cliente: any) => void
}

function ClienteForm({ isOpen, onClose, onClienteCreado }: ClienteFormProps) {
  const [nombre, setNombre] = useState('')
  const [dpi, setDpi] = useState('')
  const [fotoDpi, setFotoDpi] = useState<File | null>(null)
  const [telefonos, setTelefonos] = useState([''])
  const [direcciones, setDirecciones] = useState([''])
  const [observaciones, setObservaciones] = useState('')

  const agregarTelefono = () => {
    setTelefonos([...telefonos, ''])
  }

  const actualizarTelefono = (index: number, valor: string) => {
    const nuevosTelefonos = [...telefonos]
    nuevosTelefonos[index] = valor
    setTelefonos(nuevosTelefonos)
  }

  const eliminarTelefono = (index: number) => {
    setTelefonos(telefonos.filter((_, i) => i !== index))
  }

  const agregarDireccion = () => {
    setDirecciones([...direcciones, ''])
  }

  const actualizarDireccion = (index: number, valor: string) => {
    const nuevasDirecciones = [...direcciones]
    nuevasDirecciones[index] = valor
    setDirecciones(nuevasDirecciones)
  }

  const eliminarDireccion = (index: number) => {
    setDirecciones(direcciones.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nuevoCliente = {
      nombre,
      dpi,
      telefonos: telefonos.filter(t => t.trim() !== ''),
      direcciones: direcciones.filter(d => d.trim() !== ''),
      observaciones,
      fotoDpi: fotoDpi?.name
    }
    console.log('Cliente creado:', nuevoCliente)
    if (onClienteCreado) {
      onClienteCreado(nuevoCliente)
    }
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fadeInUp">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white rounded-t-2xl z-10">
          <h2 className="text-2xl font-bold text-slate-900">Nuevo Cliente</h2>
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
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Nombre completo *
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Juan Pérez García"
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* DPI */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              DPI *
            </label>
            <input
              type="text"
              value={dpi}
              onChange={(e) => setDpi(e.target.value)}
              placeholder="1234 56789 0123"
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Foto DPI */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Fotografía del DPI
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFotoDpi(e.target.files?.[0] || null)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            {fotoDpi && (
              <p className="mt-2 text-sm text-green-600 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {fotoDpi.name}
              </p>
            )}
          </div>

          {/* Teléfonos */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-slate-700">
                Teléfonos
              </label>
              <button
                type="button"
                onClick={agregarTelefono}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Agregar teléfono
              </button>
            </div>
            <div className="space-y-2">
              {telefonos.map((telefono, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="tel"
                    value={telefono}
                    onChange={(e) => actualizarTelefono(index, e.target.value)}
                    placeholder="5555-1234"
                    className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {telefonos.length > 1 && (
                    <button
                      type="button"
                      onClick={() => eliminarTelefono(index)}
                      className="p-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Direcciones */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-slate-700">
                Direcciones
              </label>
              <button
                type="button"
                onClick={agregarDireccion}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Agregar dirección
              </button>
            </div>
            <div className="space-y-2">
              {direcciones.map((direccion, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={direccion}
                    onChange={(e) => actualizarDireccion(index, e.target.value)}
                    placeholder="Zona 1, Ciudad de Guatemala"
                    className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {direcciones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => eliminarDireccion(index)}
                      className="p-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Observaciones */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Observaciones
            </label>
            <textarea
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              rows={3}
              placeholder="Notas adicionales sobre el cliente..."
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/30"
            >
              Crear Cliente
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ClienteForm
