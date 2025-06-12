# Proyecto Levantamiento de Requisitos e Inclusiones

## Descripción

Este proyecto es un sistema para la gestión de solicitudes de levantamiento de requisitos e inclusiones para la escuela de Ingeniería en Producción Industrial del Instituto Tecnológico de Costa Rica. 
Permite a estudiantes realizar solicitudes, a administradores y docentes gestionarlas, y administrar cursos, grupos, horarios, anteproyectos, y notificaciones.

---

## Tecnologías Utilizadas

- **Backend:** Flask (Python) con Gunicorn como servidor WSGI y Nginx como proxy inverso para producción.
- **Base de Datos:** MySQL, con esquema relacional que soporta usuarios, roles, solicitudes, cursos, grupos, horarios, anteproyectos y notificaciones.
- **Frontend:** React con arquitectura basada en componentes funcionales y hooks para manejo del estado y comunicación con la API.
- **Comunicación API:** Axios para llamadas HTTP con manejo de autenticación y estados de error.
- **Autenticación y Seguridad:** Gestión de usuarios con roles y autenticación segura.

---

## Estructura del Proyecto

### Backend

- Rutas organizadas en blueprints para modularidad.
- Modelo de datos implementado con SQLAlchemy / consultas SQL directas a MySQL.
- Servido con Gunicorn para entornos productivos.
- Proxy inverso y manejo de HTTPS con Nginx.

### Frontend

- Componentes React funcionales con hooks.
- Rutas gestionadas con React Router.
- Formularios y tablas para gestión dinámica de datos.
- Modal para mensajes y confirmaciones.

### Base de Datos

- Tablas para usuarios, roles, solicitudes, cursos, grupos, horarios, anteproyectos y notificaciones.
- Llaves foráneas para mantener la integridad referencial.
- Soporte para periodos académicos y estados de solicitudes.

---

## Instalación

### Backend

1. Clonar el repositorio.
2. Crear un entorno virtual de Python.
3. Instalar dependencias con `pip install -r requirements.txt`.
4. Configurar variables de entorno para la conexión a la base de datos.
5. Ejecutar migraciones o importar el esquema SQL.
6. Ejecutar con Gunicorn para producción o Flask directamente para desarrollo.

### Frontend

1. Navegar a la carpeta del frontend.
2. Ejecutar `npm install` para instalar dependencias.
3. Ejecutar `npm start` para iniciar el servidor de desarrollo.
4. Configurar el archivo `.env` para apuntar a la API backend.

---

## Uso

- Acceder a la aplicación web a través del navegador.
- Autenticarse con usuario y contraseña.
- Realizar solicitudes de levantamiento o inclusión.
- Administrar cursos, grupos, horarios y anteproyectos desde el dashboard.
- Recibir notificaciones sobre el estado de solicitudes.

---

## Documentación Adicional

- [Documentación API Backend](Backend/Readme.md)
- [Esquema Base de Datos](Database/Readme.md)
- [Manual Técnico Frontend](Frontend/Readme.md)

---

## Equipo

El software fue desarrollado por el grupo universitario compuesto por:

- Josue David Echeverria Perez — <jecheverria@estudiantec.cr>  
- Joselyn Vanessa Montero Rodriguez — <josmontero@estudiantec.cr>  
- Deyton Alexander Hernandez Cordoba — <deyhernandez@estudiantec.cr>  
- Alberto Jose Alvarez Badilla — <albalvarez@estudiantec.cr>  
- Kendall Rodriguez Camacho — <kenrodriguez@estudiantec.cr>  

---

## Contacto

Para dudas o contribuciones, puedes contactar a cualquiera de los integrantes a través de los correos electrónicos proporcionados.