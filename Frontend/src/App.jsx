import { useState, useContext } from 'react'
import { Route, Routes, Navigate, BrowserRouter as Router } from 'react-router-dom'
import './App.css'
import { LiaShuttleVanSolid } from 'react-icons/lia'
import Header from './components/Header'
import Menu from './components/Menu'
import LoginPage from './pages/LoginPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import Dashboard from './components/dashboard/Dashboard'
import Levantamiento from './components/levantamiento/Levantamiento'
import Inclusion from './components/inclusion/Inclusion'
import PrivateRoute from './contexts/authcontext/PrivateRoute'
import Anteproyecto from './components/anteproyectos/Anteproyecto'
import Perfil from './components/perfil/Perfil'
import Cursos from './components/cursos/Cursos'
import AddCurso from './components/cursos/AddCurso'
import EditCurso from './components/cursos/EditCurso'
import Usuarios from './components/usuarios/Usuarios'
import AddUsuarios from './components/usuarios/AddUsuarios'
import EditUsuarios from './components/usuarios/EditUsuarios'
import Programacion from './components/solicitudes/Programacion'
import Historial from './components/solicitudes/Historial'
import HistorialEstudiante from './components/solicitudes/HistorialEstudiante'
import CrearLevantamientoForm from './components/levantamiento/CrearLevantamientoForm'
import CrearInclusionForm from './components/inclusion/CrearInclusionForm'
import { AuthContext } from './contexts/authcontext/Index'

const renderWithHeader = (Component, isMobileMenuOpen, onMenuToggle, onMenuClose) => (
  <>
      <Header 
        className="sticky-top" 
        onMenuToggle={onMenuToggle}
        isMobileMenuOpen={isMobileMenuOpen}
      />
      <div className="container">
        <Menu 
          isOpen={isMobileMenuOpen}
          onClose={onMenuClose}
        />
        <div className="app-content">
          <Component />
        </div>
        {/* Mobile overlay */}
        {isMobileMenuOpen && (
          <div 
            className="mobile-overlay"
            onClick={onMenuClose}
          />
        )}
      </div>
  </>
);

function App() {
  const [count, setCount] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { loading } = useContext(AuthContext)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  if (loading) return <div>Cargando...</div>

  return (
    <>
    <Routes>
      <Route path="/" element={<Navigate to={"/login"} replace/>} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgotpassword" element={<ForgotPasswordPage />} />
      <Route path="/resetpassword" element={<ResetPasswordPage />} />
      <Route path="/perfil" element={renderWithHeader(Perfil) }/>
      <Route
        path="/inicio"
        element={
          <PrivateRoute allowedRoles={['Asistente', 'Profesora']}>
            {renderWithHeader(Dashboard, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/levantamiento"
        element={
          <PrivateRoute  allowedRoles={['Asistente']}>
            {renderWithHeader(Levantamiento, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/inclusion"
        element={
          <PrivateRoute  allowedRoles={['Asistente']}>
            {renderWithHeader(Inclusion, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/anteproyectos"
        element={
          <PrivateRoute  allowedRoles={['Profesora']}>
            {renderWithHeader(Anteproyecto, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/cursos"
        element={
          <PrivateRoute  allowedRoles={['Asistente']}>
            {renderWithHeader(Cursos, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/cursos/add"
        element={
          <PrivateRoute  allowedRoles={['Asistente']}>
            {renderWithHeader(AddCurso, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/cursos/edit"
        element={
          <PrivateRoute allowedRoles={['Asistente']}>
            {renderWithHeader(EditCurso, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/usuarios"
        element={
          <PrivateRoute allowedRoles={['Asistente']}>
            {renderWithHeader(Usuarios, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/usuarios/add"
        element={
          <PrivateRoute allowedRoles={['Asistente']}>
            {renderWithHeader(AddUsuarios, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/usuarios/edit"
        element={
          <PrivateRoute allowedRoles={['Asistente']}>
            {renderWithHeader(EditUsuarios, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/solicitudes/edit"
        element={
          <PrivateRoute allowedRoles={['Asistente']}>
            {renderWithHeader(Programacion, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/historial"
        element={
          <PrivateRoute allowedRoles={['Asistente']}>
            {renderWithHeader(Historial, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
        path="/historialEstudiante"
        element={
          <PrivateRoute allowedRoles={['Estudiante']}>
            {renderWithHeader(HistorialEstudiante)}
          </PrivateRoute>
        }
      />
      <Route
        path="/historialEstudiante/newLevantamiento"
        element={
          <PrivateRoute allowedRoles={['Estudiante']}>
            {renderWithHeader(CrearLevantamientoForm, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
          </PrivateRoute>
        }
      />
      <Route
          path="/historialEstudiante/newInclusion"
          element={
            <PrivateRoute  allowedRoles={['Estudiante']}>
              {renderWithHeader(CrearInclusionForm, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
            </PrivateRoute>
          }
        />
        <Route
          path="/historialEstudiante/editLevantamiento/:id"
          element={
            <PrivateRoute allowedRoles={['Estudiante']}>
              {renderWithHeader(CrearLevantamientoForm, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
            </PrivateRoute>
          }
        />
        <Route
          path="/historialEstudiante/editInclusion/:id"
          element={
            <PrivateRoute allowedRoles={['Estudiante']}>
              {renderWithHeader(CrearInclusionForm, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu)}
            </PrivateRoute>
          }
        />
    </Routes>
    </>
)
}


export default App
