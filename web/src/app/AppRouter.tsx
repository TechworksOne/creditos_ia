import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from '../pages/login/LoginPage'
import Layout from './Layout'
import DashboardPage from '../pages/dashboard/DashboardPage'
import ClientesPage from '../pages/clientes/ClientesPage'
import PrestamosPage from '../pages/prestamos/PrestamosPage'
import NuevoPrestamoPage from '../pages/nuevo-prestamo/NuevoPrestamoPage'
import PrestamoDetallePage from '../pages/prestamo-detalle/PrestamoDetallePage'
import HistorialClientePage from '../pages/historial-cliente/HistorialClientePage'
import MiCarteraPage from '../pages/mi-cartera/MiCarteraPage'
import ReportesPage from '../pages/reportes/ReportesPage'
import ConfiguracionPage from '../pages/configuracion/ConfiguracionPage'

function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      {/* Protected routes with Layout */}
      <Route path="/" element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="clientes" element={<ClientesPage />} />
        <Route path="clientes/:id/historial" element={<HistorialClientePage />} />
        <Route path="prestamos" element={<PrestamosPage />} />
        <Route path="prestamos/nuevo" element={<NuevoPrestamoPage />} />
        <Route path="prestamos/:id" element={<PrestamoDetallePage />} />
        <Route path="mi-cartera" element={<MiCarteraPage />} />
        <Route path="reportes" element={<ReportesPage />} />
        <Route path="configuracion" element={<ConfiguracionPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRouter
