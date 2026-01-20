import { useState } from 'react'

function ConfiguracionPage() {
  const [tipoTasa, setTipoTasa] = useState<'permil' | 'porcentaje'>('permil')
  const [tasaDefecto, setTasaDefecto] = useState('20')
  
  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Configuración</h1>
        <p className="text-slate-600 mt-1">Personaliza las opciones del sistema</p>
      </div>

      {/* Tasas de Interés */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Tasas de Interés</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Tipo de tasa
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTipoTasa('permil')}
                className={`px-6 py-4 rounded-lg font-semibold transition-all border-2 ${
                  tipoTasa === 'permil'
                    ? 'bg-blue-50 border-blue-600 text-blue-700'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="text-3xl font-bold mb-1">‰</div>
                <div className="text-sm">Por mil</div>
              </button>
              <button
                type="button"
                onClick={() => setTipoTasa('porcentaje')}
                className={`px-6 py-4 rounded-lg font-semibold transition-all border-2 ${
                  tipoTasa === 'porcentaje'
                    ? 'bg-blue-50 border-blue-600 text-blue-700'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="text-3xl font-bold mb-1">%</div>
                <div className="text-sm">Porcentaje</div>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Tasa por defecto
            </label>
            <div className="relative max-w-xs">
              <input
                type="number"
                value={tasaDefecto}
                onChange={(e) => setTasaDefecto(e.target.value)}
                className="w-full px-4 pr-12 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-semibold"
                step="0.1"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-lg">
                {tipoTasa === 'permil' ? '‰' : '%'}
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-2">Esta tasa se aplicará por defecto en nuevos préstamos</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Frecuencias permitidas
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer">
                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" />
                <span className="text-slate-900 font-medium">Diario</span>
              </label>
              <label className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer">
                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" />
                <span className="text-slate-900 font-medium">Semanal</span>
              </label>
              <label className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer">
                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" />
                <span className="text-slate-900 font-medium">Mensual</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* General Settings */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Configuración General</h2>
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Moneda
            </label>
            <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Quetzal (Q)</option>
              <option>Dólar ($)</option>
              <option>Euro (€)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Formato de fecha
            </label>
            <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Idioma
            </label>
            <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Español</option>
              <option>English</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Notificaciones</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="font-semibold text-slate-900">Recordatorios de pago</p>
              <p className="text-sm text-slate-600 mt-1">Enviar recordatorios a clientes antes del vencimiento</p>
            </div>
            <label className="relative inline-block w-12 h-6">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-12 h-6 bg-slate-300 peer-checked:bg-blue-600 rounded-full peer transition-all cursor-pointer"></div>
              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-all peer-checked:translate-x-6"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="font-semibold text-slate-900">Pagos recibidos</p>
              <p className="text-sm text-slate-600 mt-1">Notificar cuando se registre un pago</p>
            </div>
            <label className="relative inline-block w-12 h-6">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-12 h-6 bg-slate-300 peer-checked:bg-blue-600 rounded-full peer transition-all cursor-pointer"></div>
              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-all peer-checked:translate-x-6"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="font-semibold text-slate-900">Préstamos en mora</p>
              <p className="text-sm text-slate-600 mt-1">Alertas de cuotas vencidas</p>
            </div>
            <label className="relative inline-block w-12 h-6">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-12 h-6 bg-slate-300 peer-checked:bg-blue-600 rounded-full peer transition-all cursor-pointer"></div>
              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-all peer-checked:translate-x-6"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg">
          Guardar Cambios
        </button>
      </div>
    </div>
  )
}

export default ConfiguracionPage
