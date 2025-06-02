import { createContext, useEffect, useState } from "react"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const API_URL = import.meta.env.VITE_API_URL;


  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true);


  const updateRole = async () => {
      try {
          const response = await fetch(`${API_URL}/login/role`, {
              method: 'GET',
              credentials: 'include'
          });

          if (!response.ok) throw new Error('Error al obtener rol');

          const data = await response.json();
          setRole(data.Mensaje);
          return data.Mensaje;
      } catch (err) {
          setRole(null);
          console.error("Error al obtener rol:", err);
      } finally {
          setLoading(false); // Fin del chequeo
      }
  };


  useEffect(() => {
      updateRole(); // se ejecuta al iniciar la app
  }, []);


  return (
      <AuthContext.Provider value={{ role, setRole, updateRole, loading }}>
          {children}
      </AuthContext.Provider>
  );
}