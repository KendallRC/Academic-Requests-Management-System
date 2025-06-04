import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from './Index';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { role, loading } = useContext(AuthContext)


  if (loading) return <div>Cargando...</div>
  if (!role) return <Navigate to="/login" replace />


  //if (allowedRoles && !allowedRoles.includes(role)) {
  //  return <Navigate to="/login" replace /> // O mostrar un "No autorizado"
  //}

  return children
}

export default PrivateRoute