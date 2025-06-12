# Frontend

## Arquitectura del Frontend

El frontend está desarrollado con **React**, utilizando una arquitectura basada en componentes funcionales y hooks para manejar el estado, efectos y la lógica de la interfaz de usuario.

## Gestión de Estado

Se emplean hooks personalizados para manejar el estado global o específico, por ejemplo, para obtener y gestionar la información del usuario autenticado.

## Comunicación con la API

Se utiliza la librería **Axios** configurada para manejar solicitudes HTTP tanto en entornos de desarrollo como de producción, incluyendo interceptores para redireccionar en caso de sesión expirada (error 401).

## Componentes Principales

El frontend incluye componentes reutilizables como tablas genéricas con selección múltiple, modales para mensajes, y formularios para solicitudes de levantamiento o inclusión.

## Routing

El enrutamiento está manejado con React Router, definiendo rutas para distintas vistas como inicio, login, dashboard, historial, gestión de usuarios, cursos, solicitudes, perfil y otros módulos del sistema.