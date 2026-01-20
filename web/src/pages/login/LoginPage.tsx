import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Navegar al dashboard (sin autenticación real)
    navigate('/')
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-b md:bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Mobile Branding Header */}
      <div className="md:hidden w-full bg-gradient-to-br from-blue-600 via-cyan-600 to-emerald-500 px-6 py-6 animate-[fadeIn_0.6s_ease-out]">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center ring-1 ring-white/30">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-white text-xl font-bold tracking-tight">MiCartera</h1>
            <p className="text-blue-50/90 text-xs">Gestión de préstamos</p>
          </div>
        </div>
      </div>

      {/* Left Side - Desktop Branding Panel */}
      <div className="hidden md:flex md:w-1/2 lg:w-[45%] bg-gradient-to-br from-blue-600 via-cyan-600 to-emerald-500 relative overflow-hidden">
        {/* Pattern Background */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDE2YzAgMy4zMTQtMi42ODYgNi02IDZzLTYtMi42ODYtNi02IDIuNjg2LTYgNi02IDYgMi42ODYgNiA2ek0wIDUwYzAtMy4zMTQgMi42ODYtNiA2LTZzNiAyLjY4NiA2IDYtMi42ODYgNi02IDYtNi0yLjY4Ni02LTZ6bTYwIDBjMC0zLjMxNC0yLjY4Ni02LTYtNnMtNiAyLjY4Ni02IDYgMi42ODYgNiA2IDYgNi0yLjY4NiA2LTZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>
        
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent animate-[shimmer_3s_ease-in-out_infinite]"></div>
        
        <div className="relative z-10 flex flex-col justify-center px-12 lg:px-16 xl:px-20 text-white animate-[slideInLeft_0.7s_ease-out]">
          {/* Logo Icon */}
          <div className="mb-10">
            <div className="w-16 h-16 bg-white/15 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 ring-1 ring-white/30 shadow-xl">
              <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold mb-5 leading-tight tracking-tight">
              Gestiona tus<br />
              préstamos con<br />
              confianza
            </h1>
            
            <p className="text-lg text-blue-50/80 max-w-lg leading-relaxed font-light">
              Control total de tu cartera de créditos, clientes y pagos en una sola plataforma profesional.
            </p>
          </div>
          
          {/* Features List - Desktop only */}
          <div className="space-y-4 max-w-md">
            <div className="flex items-start gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:bg-white/30 transition-all duration-200 group-hover:scale-105">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-white font-medium">Seguimiento en tiempo real</p>
                <p className="text-blue-50/70 text-sm mt-0.5">Monitorea pagos y vencimientos al instante</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:bg-white/30 transition-all duration-200 group-hover:scale-105">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-white font-medium">Reportes detallados</p>
                <p className="text-blue-50/70 text-sm mt-0.5">Análisis completo de tu cartera</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:bg-white/30 transition-all duration-200 group-hover:scale-105">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-white font-medium">Gestión intuitiva</p>
                <p className="text-blue-50/70 text-sm mt-0.5">Interfaz simple y fácil de usar</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form (Mobile-First) */}
      <div className="flex-1 flex items-center justify-center px-6 py-8 md:py-8 md:px-8 lg:px-12 animate-[fadeInUp_0.7s_ease-out]">
        <div className="w-full max-w-md md:max-w-lg">
          {/* Card Container - Desktop only */}
          <div className="md:bg-white md:rounded-3xl md:shadow-2xl md:shadow-slate-900/10 md:p-10 lg:p-12 md:border md:border-slate-200/50">
            
            {/* Logo - Desktop */}
            <div className="hidden md:flex justify-center mb-8">
              <img 
                src="/logo-micartera.svg" 
                alt="MiCartera Logo" 
                className="h-14 w-auto"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.parentElement!.innerHTML = '<div class="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg"><svg class="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>'
                }}
              />
            </div>

            {/* Title */}
            <div className="text-center mb-8 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 tracking-tight">
                Iniciar Sesión
              </h2>
              <p className="text-slate-500 text-sm md:text-base">
                Ingresa tus credenciales para continuar
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-2">
                <label 
                  htmlFor="email" 
                  className="block text-sm font-semibold text-slate-700"
                >
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3.5 md:py-3 text-base border border-slate-300 rounded-xl bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-slate-400 hover:shadow-sm"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label 
                  htmlFor="password" 
                  className="block text-sm font-semibold text-slate-700"
                >
                  Contraseña
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3.5 md:py-3 text-base border border-slate-300 rounded-xl bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-slate-400 hover:shadow-sm"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full mt-6 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3.5 md:py-3.5 px-6 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-600/40 hover:scale-[1.01] active:scale-[0.99]"
              >
                Ingresar
              </button>
            </form>

            {/* Footer */}
            <div className="mt-8 md:mt-8 text-center space-y-1.5">
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-800">MiCartera</span> — Sistema de gestión para prestamistas
              </p>
              <p className="text-xs text-slate-500">
                Diseñado por <span className="font-semibold text-slate-600">TechWorks One S.A.</span>
              </p>
              <p className="text-xs text-slate-400">
                © {new Date().getFullYear()} Todos los derechos reservados
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
                