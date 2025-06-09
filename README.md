# Manual Técnico - Sistema de Levantamiento de Requisitos e Inclusiones

## Tabla de Contenidos
1. [Introducción](#introducción)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Tecnologías Utilizadas](#tecnologías-utilizadas)
4. [Estructura del Proyecto](#estructura-del-proyecto)
5. [Base de Datos](#base-de-datos)
6. [API Backend](#api-backend)
7. [Frontend](#frontend)
8. [Configuración de Desarrollo](#configuración-de-desarrollo)
9. [Configuración de Producción](#configuración-de-producción)
10. [Seguridad](#seguridad)
11. [Mantenimiento](#mantenimiento)
12. [Resolución de Problemas](#resolución-de-problemas)

---

## Introducción

El Sistema de Levantamiento de Requisitos e Inclusiones es una aplicación web full-stack desarrollada para la Escuela de Ingeniería en Producción Industrial del Instituto Tecnológico de Costa Rica. El sistema permite gestionar solicitudes de levantamiento de prerequisitos e inclusiones de cursos de manera automatizada.

### Propósito del Sistema
- Automatizar el proceso de solicitudes de levantamiento de prerequisitos
- Gestionar solicitudes de inclusión en cursos llenos
- Validar automáticamente documentos PDF (registro de notas e informe de matrícula)
- Generar reportes y estadísticas
- Administrar usuarios, cursos y períodos de recepción

---

## Arquitectura del Sistema

### Arquitectura General
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │
│    Frontend     │◄──►│     Backend     │◄──►│   Base de       │
│   (React.js)    │    │   (Flask API)   │    │   Datos         │
│                 │    │                 │    │   (MySQL)       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Componentes Principales
1. **Frontend**: Aplicación React.js con interfaz responsiva
2. **Backend**: API REST desarrollada en Flask (Python)
3. **Base de Datos**: MySQL con diseño normalizado
4. **Servicios Externos**: Validación de PDF, generación de reportes

---

## Tecnologías Utilizadas

### Frontend
- **React.js 18+**: Framework principal
- **React Router**: Navegación entre páginas
- **Axios**: Cliente HTTP para comunicación con API
- **React Select**: Componentes de selección avanzados
- **CSS3**: Estilos y diseño responsivo
- **React Icons**: Iconografía

### Backend
- **Flask 2.3+**: Framework web de Python
- **Flask-CORS**: Manejo de CORS
- **Flask-JWT-Extended**: Autenticación JWT
- **SQLAlchemy**: ORM para base de datos
- **PyMySQL**: Conector MySQL
- **PyMuPDF (fitz)**: Procesamiento de archivos PDF
- **ReportLab**: Generación de reportes PDF
- **openpyxl**: Manejo de archivos Excel

### Base de Datos
- **MySQL 8.0+**: Sistema de gestión de base de datos
- **Diseño normalizado**: Tercera forma normal (3NF)

### Infraestructura
- **Azure Static Web Apps**: Hosting del frontend
- **Azure App Service**: Hosting del backend (opcional)
- **Azure Database for MySQL**: Base de datos en la nube

---

## Estructura del Proyecto

```
Levantamiento-de-Requisitos-e-Inclusiones/
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── anteproyectos/
│   │   │   ├── cursos/
│   │   │   ├── inclusion/
│   │   │   ├── levantamiento/
│   │   │   ├── perfil/
│   │   │   ├── solicitudes/
│   │   │   ├── tabla/
│   │   │   └── usuarios/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── utils/
│   ├── public/
│   └── package.json
├── Backend/
│   ├── app/
│   │   ├── application/
│   │   │   └── services/
│   │   ├── domain/
│   │   │   └── models/
│   │   ├── infrastructure/
│   │   │   └── routes/
│   │   └── config/
│   ├── requirements.txt
│   └── app.py
└── README.md
```

### Frontend - Estructura Detallada

#### Componentes por Módulo
```
components/
├── anteproyectos/
│   └── Anteproyecto.jsx          # Gestión de anteproyectos
├── cursos/
│   ├── CrearCurso.jsx            # Creación de cursos
│   ├── EditCurso.jsx             # Edición de cursos
│   └── Cursos.jsx                # Lista de cursos
├── inclusion/
│   └── CrearInclusionForm.jsx    # Formulario de inclusión
├── levantamiento/
│   └── CrearLevantamientoForm.jsx # Formulario de levantamiento
├── perfil/
│   └── Perfil.jsx                # Gestión de perfil de usuario
├── solicitudes/
│   └── Historial.jsx             # Historial de solicitudes
├── tabla/
│   ├── DetalleSolicitud.jsx      # Detalle de solicitudes
│   └── Tabla.jsx                 # Componente de tabla genérico
└── usuarios/
    ├── CrearUsuario.jsx          # Creación de usuarios
    ├── EditarUsuario.jsx         # Edición de usuarios
    └── Usuarios.jsx              # Lista de usuarios
```

#### Páginas Principales
```
pages/
├── Dashboard.jsx                 # Panel principal
├── Home.jsx                     # Página de inicio
├── Login.jsx                    # Página de autenticación
├── ModalMessage.jsx             # Modal de mensajes
└── Programacion.jsx             # Configuración de períodos
```

### Backend - Estructura Detallada

#### Servicios de Aplicación
```
application/services/
├── anteproyectos_service.py     # Lógica de anteproyectos
├── cursos_service.py            # Lógica de cursos
├── inclusiones_service.py       # Lógica de inclusiones
├── levantamientos_service.py    # Lógica de levantamientos
├── recepcion_service.py         # Lógica de períodos de recepción
├── reportes_service.py          # Generación de reportes
├── usuarios_service.py          # Lógica de usuarios
└── extracted_files/
    ├── get_historial_notas.py   # Extracción de registro de notas
    └── get_horario_informe_matricula.py # Extracción de informe matrícula
```

#### Modelos de Dominio
```
domain/models/
├── anteproyecto.py              # Modelo de anteproyecto
├── curso.py                     # Modelo de curso
├── grupo.py                     # Modelo de grupo
├── solicitud.py                 # Modelo de solicitud
└── usuario.py                   # Modelo de usuario
```

#### Rutas de API
```
infrastructure/routes/
├── anteproyectos_routes.py      # Endpoints de anteproyectos
├── auth_routes.py               # Endpoints de autenticación
├── cursos_routes.py             # Endpoints de cursos
├── grupos_routes.py             # Endpoints de grupos
├── recepcion_routes.py          # Endpoints de recepción
├── reportes_routes.py           # Endpoints de reportes
├── solicitudes_routes.py        # Endpoints de solicitudes
└── usuarios_routes.py           # Endpoints de usuarios
```

---

## Base de Datos

### Modelo de Datos

#### Tablas Principales
1. **usuarios**: Información de usuarios del sistema
2. **cursos**: Catálogo de cursos
3. **grupos**: Grupos de cursos con horarios
4. **solicitudes**: Solicitudes de levantamiento e inclusión
5. **anteproyectos**: Anteproyectos de estudiantes
6. **recepcion_solicitudes**: Períodos de recepción

#### Relaciones
```sql
usuarios (1) ──── (N) solicitudes
cursos (1) ──── (N) grupos
cursos (1) ──── (N) solicitudes
usuarios (1) ──── (N) anteproyectos
```

### Valores Predefinidos

#### Roles de Usuario
```sql
INSERT INTO roles VALUES 
('Estudiante'), 
('Asistente'), 
('Profesora'), 
('Administrador');
```

#### Estados de Solicitud
```sql
INSERT INTO estados_solicitud VALUES 
('Pendiente'), 
('Aprobada'), 
('Rechazada');
```

#### Tipos de Solicitud
```sql
INSERT INTO tipos_solicitud VALUES 
('Levantamiento'), 
('Inclusion');
```

#### Períodos Académicos
```sql
INSERT INTO periodos VALUES 
('Verano'), 
('Semestre I'), 
('Semestre II');
```

### Scripts de Base de Datos

#### Creación de Tablas
```sql
-- Tabla usuarios
CREATE TABLE usuarios (
    carne VARCHAR(20) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo VARCHAR(100) UNIQUE NOT NULL,
    contraseña VARCHAR(255) NOT NULL,
    rol ENUM('Estudiante', 'Asistente', 'Profesora', 'Administrador') NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla cursos
CREATE TABLE cursos (
    codigo VARCHAR(20) PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    estado BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla solicitudes
CREATE TABLE solicitudes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    carne_estudiante VARCHAR(20) NOT NULL,
    tipo ENUM('Levantamiento', 'Inclusion') NOT NULL,
    curso_matricular VARCHAR(20) NOT NULL,
    curso_levantar VARCHAR(20),
    grupo INT,
    periodo ENUM('Verano', 'Semestre I', 'Semestre II') NOT NULL,
    anho YEAR NOT NULL,
    situacion_especial TEXT,
    estado ENUM('Pendiente', 'Aprobada', 'Rechazada') DEFAULT 'Pendiente',
    retroalimentacion TEXT,
    fecha_solicitud TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (carne_estudiante) REFERENCES usuarios(carne),
    FOREIGN KEY (curso_matricular) REFERENCES cursos(codigo),
    FOREIGN KEY (curso_levantar) REFERENCES cursos(codigo)
);
```

---

## API Backend

### Arquitectura de la API

#### Patrón de Diseño
El backend utiliza una arquitectura en capas:
- **Rutas (Routes)**: Manejo de endpoints HTTP
- **Servicios (Services)**: Lógica de negocio
- **Modelos (Models)**: Representación de datos
- **Infraestructura**: Conexión a base de datos

#### Autenticación JWT
```python
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

# Generación de token
@auth_routes.route('/login', methods=['POST'])
def login():
    email = request.json.get('email')
    password = request.json.get('password')
    
    user = authenticate_user(email, password)
    if user:
        token = create_access_token(
            identity=user.carne,
            additional_claims={"role": user.rol}
        )
        response = jsonify({"token": token})
        response.set_cookie(
            "access_token", 
            token,
            httponly=True,
            samesite="None" if PRODUCTION else "Lax",
            secure=PRODUCTION
        )
        return response
    return jsonify({"error": "Invalid credentials"}), 401
```

### Endpoints Principales

#### Autenticación
```python
POST /login                      # Iniciar sesión
POST /logout                     # Cerrar sesión
GET /verify-token               # Verificar token válido
```

#### Solicitudes
```python
# Levantamiento de Requisitos
POST /solicitudes/levantamiento/crear
POST /solicitudes/levantamiento/validar_registro_notas
POST /solicitudes/levantamiento/aprobar
POST /solicitudes/levantamiento/rechazar
POST /solicitudes/levantamiento/editar
POST /solicitudes/levantamiento/eliminar

# Inclusiones
POST /solicitudes/inclusion/crear
POST /solicitudes/inclusion/validar_informe_matricula
POST /solicitudes/inclusion/aprobar
POST /solicitudes/inclusion/rechazar
POST /solicitudes/inclusion/editar
POST /solicitudes/inclusion/eliminar

# Historial
GET /solicitudes/historial/{carne}   # Historial de estudiante
GET /solicitudes/historial           # Todas las solicitudes (Asistente)
```

#### Usuarios
```python
POST /usuarios/crear_usuario         # Crear usuario individual
POST /usuarios/usuarios_excel        # Crear usuarios desde Excel
GET /usuarios/get_all               # Obtener todos los usuarios
PUT /usuarios/{carne}               # Modificar usuario
DELETE /usuarios/{carne}            # Eliminar usuario
GET /usuarios/current               # Información del usuario actual
```

#### Cursos
```python
POST /curso/                        # Crear curso
GET /curso/get_all                  # Obtener todos los cursos
GET /curso/codigo/{codigo}          # Obtener curso por código
GET /curso/by_state                 # Obtener cursos por estado
PUT /curso/editar/{codigo}          # Editar curso
DELETE /curso/eliminar/{codigo}     # Eliminar curso
GET /curso/{codigo}/levantables     # Obtener prerequisitos levantables
```

### Validación de Archivos PDF

#### Validación de Registro de Notas
```python
def validate_estudiante(file, carne_estudiante):
    """
    Valida que el registro de notas pertenezca al estudiante
    y extraiga la información relevante
    """
    try:
        texto = extract_text_from_pdf(file)
        
        # Extraer carné del PDF
        carne_match = re.search(r'Carrera\s*(\d{10})', texto)
        if not carne_match:
            return False, "No se pudo encontrar el carné en el registro"
        
        carne_pdf = carne_match.group(1)
        if carne_pdf != carne_estudiante:
            return False, "El registro de notas no pertenece al estudiante"
        
        return True, "Registro validado correctamente"
    except Exception as e:
        return False, f"Error al procesar el PDF: {str(e)}"
```

#### Validación de Informe de Matrícula
```python
def get_horario(archivo_pdf):
    """
    Extrae información del informe de matrícula:
    - Carné del estudiante
    - Período y año
    - Horarios de cursos matriculados
    """
    texto = extract_text_from_pdf(archivo_pdf)
    
    # Extraer carné
    carne = re.search(r'Carrera\s*(\d{10})', texto).group(1)
    
    # Extraer período y año
    periodo_año = re.search(r'SEMESTRE\s*(\d+)\s*(\d{4})', texto)
    periodo = periodo_año.group(1)
    año = periodo_año.group(2)
    
    # Extraer horarios
    horarios = extract_horarios_from_text(texto)
    
    return {
        "carne": carne,
        "periodo": periodo,
        "anho": año,
        "horario": horarios
    }
```

### Generación de Reportes

#### Reportes PDF
```python
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle

def generate_pdf_report(solicitudes, tipo_reporte):
    """
    Genera reporte PDF de solicitudes
    """
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter)
    
    # Preparar datos
    data = [['Carné', 'Curso', 'Estado', 'Fecha']]
    for solicitud in solicitudes:
        data.append([
            solicitud.carne_estudiante,
            solicitud.curso_matricular,
            solicitud.estado,
            solicitud.fecha_solicitud.strftime('%d/%m/%Y')
        ])
    
    # Crear tabla
    table = Table(data)
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 14),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    
    doc.build([table])
    buffer.seek(0)
    return buffer
```

---

## Frontend

### Arquitectura del Frontend

#### Estructura de Componentes
El frontend utiliza una arquitectura basada en componentes funcionales de React con hooks:

```jsx
// Ejemplo de componente con hooks
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CrearLevantamientoForm = () => {
    const [cursoMatricular, setCursoMatricular] = useState('');
    const [requisitoLevantar, setRequisitoLevantar] = useState('');
    const [situacionEspecial, setSituacionEspecial] = useState('');
    
    useEffect(() => {
        // Cargar datos iniciales
        loadCursos();
    }, []);
    
    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post('/api/solicitudes/levantamiento/crear', {
                curso_matricular: cursoMatricular,
                curso_levantar: requisitoLevantar,
                situacion_especial: situacionEspecial
            });
            // Manejar respuesta
        } catch (error) {
            console.error('Error:', error);
        }
    };
    
    return (
        <form onSubmit={handleSubmit}>
            {/* Formulario */}
        </form>
    );
};
```

#### Gestión de Estado
```jsx
// Hook personalizado para gestión de usuario
const useCurrentUser = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axios.get('/api/usuarios/current');
                setUser(response.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        
        fetchUser();
    }, []);
    
    return { user, loading, error };
};
```

#### Comunicación con API
```jsx
// Configuración de Axios
const API_URL = process.env.NODE_ENV === 'production' 
    ? 'https://api.production.com' 
    : 'http://localhost:5000';

axios.defaults.withCredentials = true;

// Interceptor para manejo de errores
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            // Redirigir a login
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);
```

### Componentes Principales

#### Tabla Genérica
```jsx
const Tabla = ({ data, headers, onDoubleClick, checkbox = false }) => {
    const [selectedItems, setSelectedItems] = useState([]);
    
    const handleSelectAll = (event) => {
        if (event.target.checked) {
            setSelectedItems(data.map((_, index) => index));
        } else {
            setSelectedItems([]);
        }
    };
    
    return (
        <table className="custom-table">
            <thead>
                <tr>
                    {checkbox && (
                        <th>
                            <input 
                                type="checkbox" 
                                onChange={handleSelectAll}
                                checked={selectedItems.length === data.length}
                            />
                        </th>
                    )}
                    {headers.map((header, index) => (
                        <th key={index}>{header}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {data.map((item, index) => (
                    <tr 
                        key={index} 
                        onDoubleClick={() => onDoubleClick?.(item)}
                        className={selectedItems.includes(index) ? 'selected' : ''}
                    >
                        {checkbox && (
                            <td>
                                <input 
                                    type="checkbox"
                                    checked={selectedItems.includes(index)}
                                    onChange={(e) => {
                                        if (e.target.checked) {
                                            setSelectedItems([...selectedItems, index]);
                                        } else {
                                            setSelectedItems(selectedItems.filter(i => i !== index));
                                        }
                                    }}
                                />
                            </td>
                        )}
                        {Object.values(item).map((value, cellIndex) => (
                            <td key={cellIndex}>{value}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};
```

#### Modal de Mensajes
```jsx
const ModalMessage = ({ tipo, mensaje, onClose, onConfirm }) => {
    const [isVisible, setIsVisible] = useState(false);
    
    useEffect(() => {
        if (mensaje) {
            setIsVisible(true);
        }
    }, [mensaje]);
    
    const handleClose = () => {
        setIsVisible(false);
        setTimeout(() => onClose(), 300);
    };
    
    return (
        <div className={`modal-overlay ${isVisible ? 'visible' : ''}`}>
            <div className="modal-content">
                <h3>{getModalTitle(tipo)}</h3>
                <p>{mensaje}</p>
                <div className="modal-buttons">
                    {tipo === 2 ? (
                        <>
                            <button onClick={onConfirm}>Confirmar</button>
                            <button onClick={handleClose}>Cancelar</button>
                        </>
                    ) : (
                        <button onClick={handleClose}>Aceptar</button>
                    )}
                </div>
            </div>
        </div>
    );
};
```

### Routing
```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/historialEstudiante" element={<HistorialEstudiante />} />
                <Route path="/historial" element={<Historial />} />
                <Route path="/usuarios" element={<Usuarios />} />
                <Route path="/cursos" element={<Cursos />} />
                <Route path="/levantamiento" element={<CrearLevantamientoForm />} />
                <Route path="/inclusion" element={<CrearInclusionForm />} />
                <Route path="/anteproyectos" element={<Anteproyecto />} />
                <Route path="/programacion" element={<Programacion />} />
                <Route path="/perfil" element={<Perfil />} />
            </Routes>
        </Router>
    );
};
```

---

## Configuración de Desarrollo

### Requisitos del Sistema

#### Versiones Requeridas
- **Node.js**: 16.0.0 o superior
- **Python**: 3.8 o superior
- **MySQL**: 8.0 o superior
- **Git**: 2.30 o superior

### Configuración del Backend

#### 1. Clonación del Repositorio
```bash
git clone https://github.com/usuario/Levantamiento-de-Requisitos-e-Inclusiones.git
cd Levantamiento-de-Requisitos-e-Inclusiones/Backend
```

#### 2. Entorno Virtual
```bash
# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

#### 3. Instalación de Dependencias
```bash
pip install -r requirements.txt
```

#### 4. Configuración de Variables de Entorno
```bash
# Crear archivo .env
touch .env
```

```env
# .env file
FLASK_APP=app.py
FLASK_ENV=development
FLASK_DEBUG=True

# Base de datos
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password
DB_NAME=levantamiento_requisitos

# JWT
JWT_SECRET_KEY=your-secret-key-here
JWT_ACCESS_TOKEN_EXPIRES=86400

# CORS
CORS_ORIGINS=http://localhost:3000

# Configuración de archivos
UPLOAD_FOLDER=uploads
MAX_CONTENT_LENGTH=16777216  # 16MB
```

#### 5. Configuración de Base de Datos
```bash
# Ejecutar script de creación de base de datos
mysql -u root -p < database/create_database.sql

# Ejecutar migraciones
python manage.py db upgrade
```

#### 6. Ejecutar Servidor de Desarrollo
```bash
python app.py
```

### Configuración del Frontend

#### 1. Navegación al Directorio Frontend
```bash
cd ../Frontend
```

#### 2. Instalación de Dependencias
```bash
npm install
```

#### 3. Configuración de Variables de Entorno
```bash
# Crear archivo .env
touch .env.local
```

```env
# .env.local
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENVIRONMENT=development
```

#### 4. Ejecutar Servidor de Desarrollo
```bash
npm start
```

### Scripts de Desarrollo

#### Backend
```bash
# Ejecutar tests
python -m pytest tests/

# Ejecutar con hot reload
flask run --debug

# Generar requirements.txt
pip freeze > requirements.txt
```

#### Frontend
```bash
# Ejecutar tests
npm test

# Build para producción
npm run build

# Analizar bundle
npm run analyze
```

---

## Configuración de Producción

### Despliegue en Azure

#### Frontend (Azure Static Web Apps)

1. **Configuración de Build**
```yaml
# .github/workflows/azure-static-web-apps.yml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches:
      - main
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches:
      - main

jobs:
  build_and_deploy_job:
    if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
    runs-on: ubuntu-latest
    name: Build and Deploy Job
    steps:
      - uses: actions/checkout@v2
        with:
          submodules: true
      - name: Build And Deploy
        id: builddeploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: "upload"
          app_location: "/Frontend"
          api_location: ""
          output_location: "build"
```

2. **Variables de Entorno de Producción**
```env
REACT_APP_API_URL=https://api.production.com
REACT_APP_ENVIRONMENT=production
```

#### Backend (Azure App Service)

1. **Configuración de requirements.txt**
```txt
Flask==2.3.2
Flask-CORS==4.0.0
Flask-JWT-Extended==4.5.2
SQLAlchemy==1.4.48
PyMySQL==1.0.3
PyMuPDF==1.22.3
reportlab==4.0.4
openpyxl==3.1.2
python-dotenv==1.0.0
gunicorn==20.1.0
```

2. **Configuración de startup.sh**
```bash
#!/bin/bash
gunicorn --bind 0.0.0.0:8000 --workers 3 --timeout 120 app:app
```

3. **Variables de Entorno Azure**
```bash
az webapp config appsettings set --resource-group myResourceGroup --name myApp --settings \
    DB_HOST=myserver.mysql.database.azure.com \
    DB_PORT=3306 \
    DB_USER=myuser@myserver \
    DB_PASSWORD=mypassword \
    DB_NAME=levantamiento_requisitos \
    JWT_SECRET_KEY=production-secret-key \
    FLASK_ENV=production \
    CORS_ORIGINS=https://myapp.azurestaticapps.net
```

#### Base de Datos (Azure Database for MySQL)

1. **Configuración de Firewall**
```bash
az mysql server firewall-rule create \
    --resource-group myResourceGroup \
    --server myserver \
    --name AllowAzureServices \
    --start-ip-address 0.0.0.0 \
    --end-ip-address 0.0.0.0
```

2. **String de Conexión SSL**
```python
SQLALCHEMY_DATABASE_URI = f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}?ssl_ca=BaltimoreCyberTrustRoot.crt.pem&ssl_disabled=False"
```

### Configuración de Cookies para Producción

#### Backend
```python
# Configuración para producción
if os.getenv('FLASK_ENV') == 'production':
    app.config['SESSION_COOKIE_SECURE'] = True
    app.config['SESSION_COOKIE_HTTPONLY'] = True
    app.config['SESSION_COOKIE_SAMESITE'] = 'None'
else:
    app.config['SESSION_COOKIE_SECURE'] = False
    app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'
```

#### Frontend
```javascript
// Configuración de Axios para producción
axios.defaults.withCredentials = true;
if (process.env.NODE_ENV === 'production') {
    axios.defaults.xsrfCookieName = 'XSRF-TOKEN';
    axios.defaults.xsrfHeaderName = 'X-XSRF-TOKEN';
}
```

---

## Seguridad

### Autenticación y Autorización

#### JWT Token Configuration
```python
from flask_jwt_extended import JWTManager

app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)
app.config['JWT_TOKEN_LOCATION'] = ['cookies']
app.config['JWT_COOKIE_SECURE'] = True if PRODUCTION else False
app.config['JWT_COOKIE_CSRF_PROTECT'] = True
```

#### Decorador de Autorización por Rol
```python
from functools import wraps
from flask_jwt_extended import get_jwt

def role_required(*allowed_roles):
    def decorator(f):
        @wraps(f)
        @jwt_required()
        def decorated_function(*args, **kwargs):
            claims = get_jwt()
            user_role = claims.get('role')
            
            if user_role not in allowed_roles:
                return jsonify({'error': 'Insufficient permissions'}), 403
            
            return f(*args, **kwargs)
        return decorated_function
    return decorator

# Uso
@app.route('/admin-only')
@role_required('Asistente', 'Administrador')
def admin_endpoint():
    return jsonify({'message': 'Admin access granted'})
```

### Validación de Entrada

#### Validación de Archivos PDF
```python
import magic

def validate_pdf_file(file):
    """
    Valida que el archivo sea realmente un PDF
    """
    if not file:
        return False, "No se proporcionó archivo"
    
    if file.filename == '':
        return False, "Nombre de archivo vacío"
    
    # Verificar extensión
    if not file.filename.lower().endswith('.pdf'):
        return False, "El archivo debe ser un PDF"
    
    # Verificar tipo MIME
    file_type = magic.from_buffer(file.read(1024), mime=True)
    file.seek(0)  # Resetear posición
    
    if file_type != 'application/pdf':
        return False, "El archivo no es un PDF válido"
    
    # Verificar tamaño
    file.seek(0, 2)  # Ir al final
    size = file.tell()
    file.seek(0)  # Resetear
    
    if size > 16 * 1024 * 1024:  # 16MB máximo
        return False, "El archivo es demasiado grande (máximo 16MB)"
    
    return True, "Archivo válido"
```

#### Sanitización de Datos
```python
import bleach
from html import escape

def sanitize_input(data):
    """
    Sanitiza entrada del usuario
    """
    if isinstance(data, str):
        # Escapar HTML
        data = escape(data)
        # Limpiar con bleach
        data = bleach.clean(data, strip=True)
        # Remover espacios extras
        data = data.strip()
    
    return data

def validate_carne(carne):
    """
    Valida formato de carné estudiantil
    """
    import re
    pattern = r'^\d{10}$'
    return bool(re.match(pattern, carne))
```

### Protección CORS
```python
from flask_cors import CORS

# Configuración restrictiva para producción
if PRODUCTION:
    CORS(app, 
         origins=['https://myapp.azurestaticapps.net'],
         supports_credentials=True,
         allow_headers=['Content-Type', 'Authorization'],
         methods=['GET', 'POST', 'PUT', 'DELETE'])
else:
    # Configuración para desarrollo
    CORS(app, origins=['http://localhost:3000'], supports_credentials=True)
```

### Manejo de Errores
```python
from flask import jsonify
import logging

@app.errorhandler(400)
def bad_request(error):
    return jsonify({'error': 'Bad request'}), 400

@app.errorhandler(401)
def unauthorized(error):
    return jsonify({'error': 'Unauthorized'}), 401

@app.errorhandler(403)
def forbidden(error):
    return jsonify({'error': 'Forbidden'}), 403

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    logging.error(f"Internal error: {error}")
    return jsonify({'error': 'Internal server error'}), 500
```

---

## Mantenimiento

### Logging

#### Configuración de Logs
```python
import logging
from logging.handlers import RotatingFileHandler
import os

def setup_logging(app):
    if not app.debug:
        if not os.path.exists('logs'):
            os.mkdir('logs')
        
        file_handler = RotatingFileHandler(
            'logs/levantamiento.log', 
            maxBytes=10240000, 
            backupCount=10
        )
        
        file_handler.setFormatter(logging.Formatter(
            '%(asctime)s %(levelname)s: %(message)s [in %(pathname)s:%(lineno)d]'
        ))
        
        file_handler.setLevel(logging.INFO)
        app.logger.addHandler(file_handler)
        app.logger.setLevel(logging.INFO)
        app.logger.info('Aplicación iniciada')
```

#### Logs de Auditoría
```python
def log_user_action(action, user_carne, details=None):
    """
    Registra acciones de usuario para auditoría
    """
    app.logger.info(f"USER_ACTION: {action} by {user_carne} - {details}")

# Uso en endpoints
@solicitudes_routes.route('/levantamiento/aprobar', methods=['POST'])
@role_required('Asistente')
def aprobar_levantamiento():
    data = request.get_json()
    user_carne = get_jwt_identity()
    
    # Procesar aprobación
    result = LevantamientosService.aprobar_solicitud(data['id_solicitud'])
    
    # Log de auditoría
    log_user_action(
        'APROBAR_LEVANTAMIENTO', 
        user_carne, 
        f"Solicitud ID: {data['id_solicitud']}"
    )
    
    return jsonify(result)
```

### Backup de Base de Datos

#### Script de Backup Automático
```bash
#!/bin/bash
# backup_db.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"
DB_NAME="levantamiento_requisitos"
DB_USER="backup_user"
DB_PASSWORD="backup_password"

# Crear directorio si no existe
mkdir -p $BACKUP_DIR

# Realizar backup
mysqldump -u $DB_USER -p$DB_PASSWORD $DB_NAME > $BACKUP_DIR/backup_$DATE.sql

# Comprimir backup
gzip $BACKUP_DIR/backup_$DATE.sql

# Eliminar backups antiguos (más de 30 días)
find $BACKUP_DIR -name "backup_*.sql.gz" -mtime +30 -delete

echo "Backup completado: backup_$DATE.sql.gz"
```

#### Cron Job para Backup Automático
```bash
# Editar crontab
crontab -e

# Agregar línea para backup diario a las 2 AM
0 2 * * * /path/to/backup_db.sh >> /var/log/backup.log 2>&1
```

### Monitoreo

#### Health Check Endpoint
```python
@app.route('/health')
def health_check():
    try:
        # Verificar conexión a base de datos
        db.session.execute('SELECT 1')
        
        # Verificar servicios críticos
        health_status = {
            'status': 'healthy',
            'timestamp': datetime.utcnow().isoformat(),
            'database': 'connected',
            'version': '1.0.0'
        }
        
        return jsonify(health_status), 200
    except Exception as e:
        return jsonify({
            'status': 'unhealthy',
            'error': str(e),
            'timestamp': datetime.utcnow().isoformat()
        }), 500
```

#### Métricas de Rendimiento
```python
import time
from functools import wraps

def monitor_performance(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        start_time = time.time()
        
        try:
            result = f(*args, **kwargs)
            status = 'success'
        except Exception as e:
            status = 'error'
            raise
        finally:
            execution_time = time.time() - start_time
            app.logger.info(f"PERFORMANCE: {f.__name__} - {execution_time:.3f}s - {status}")
        
        return result
    return decorated_function

# Uso
@app.route('/solicitudes/historial')
@monitor_performance
def get_historial():
    # Lógica del endpoint
    pass
```

### Optimización de Base de Datos

#### Índices Recomendados
```sql
-- Índices para mejorar rendimiento
CREATE INDEX idx_solicitudes_carne ON solicitudes(carne_estudiante);
CREATE INDEX idx_solicitudes_estado ON solicitudes(estado);
CREATE INDEX idx_solicitudes_fecha ON solicitudes(fecha_solicitud);
CREATE INDEX idx_solicitudes_curso ON solicitudes(curso_matricular);
CREATE INDEX idx_usuarios_correo ON usuarios(correo);
CREATE INDEX idx_cursos_estado ON cursos(estado);

-- Índice compuesto para consultas frecuentes
CREATE INDEX idx_solicitudes_periodo_anho ON solicitudes(periodo, anho);
```

#### Query Optimization
```python
# Mal: N+1 queries
solicitudes = Solicitud.query.all()
for solicitud in solicitudes:
    usuario = Usuario.query.get(solicitud.carne_estudiante)

# Bien: Join con eager loading
solicitudes = db.session.query(Solicitud)\
    .join(Usuario, Solicitud.carne_estudiante == Usuario.carne)\
    .all()
```

---

## Resolución de Problemas

### Problemas Comunes

#### Error de CORS
**Síntoma**: Error de CORS en el frontend
**Solución**:
```python
# Backend - verificar configuración CORS
from flask_cors import CORS

CORS(app, 
     origins=['http://localhost:3000'],  # Desarrollo
     supports_credentials=True)

# Frontend - verificar configuración axios
axios.defaults.withCredentials = true;
```

#### Error de Autenticación JWT
**Síntoma**: Token JWT no válido
**Diagnóstico**:
```python
@app.route('/debug/token')
@jwt_required()
def debug_token():
    claims = get_jwt()
    identity = get_jwt_identity()
    return jsonify({
        'claims': claims,
        'identity': identity
    })
```

#### Error de Conexión a Base de Datos
**Síntoma**: Cannot connect to MySQL server
**Solución**:
```python
# Verificar configuración
def test_db_connection():
    try:
        result = db.session.execute('SELECT 1')
        return "Conexión exitosa"
    except Exception as e:
        return f"Error de conexión: {str(e)}"
```

#### Error de Validación de PDF
**Síntoma**: PDF no se puede procesar
**Diagnóstico**:
```python
def debug_pdf_processing(file):
    try:
        import fitz
        pdf = fitz.open(stream=file.read(), filetype="pdf")
        text = ""
        for page in pdf:
            text += page.get_text()
        return f"PDF procesado: {len(text)} caracteres"
    except Exception as e:
        return f"Error procesando PDF: {str(e)}"
```

### Herramientas de Debug

#### Debug del Backend
```python
# Modo debug
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

# Log de queries SQL
import logging
logging.basicConfig()
logging.getLogger('sqlalchemy.engine').setLevel(logging.INFO)
```

#### Debug del Frontend
```javascript
// Configuración de desarrollo
if (process.env.NODE_ENV === 'development') {
    // Habilitar logs detallados
    axios.interceptors.request.use(request => {
        console.log('Starting Request', request);
        return request;
    });
    
    axios.interceptors.response.use(
        response => {
            console.log('Response:', response);
            return response;
        },
        error => {
            console.log('Error Response:', error.response);
            return Promise.reject(error);
        }
    );
}
```

### Comandos Útiles

#### Base de Datos
```bash
# Conectar a MySQL
mysql -u root -p levantamiento_requisitos

# Ver estructura de tabla
DESCRIBE solicitudes;

# Ver índices
SHOW INDEX FROM solicitudes;

# Verificar rendimiento de query
EXPLAIN SELECT * FROM solicitudes WHERE estado = 'Pendiente';
```

#### Logs
```bash
# Ver logs en tiempo real
tail -f logs/levantamiento.log

# Buscar errores específicos
grep "ERROR" logs/levantamiento.log

# Analizar patrones de uso
grep "USER_ACTION" logs/levantamiento.log | tail -100
```

#### Sistema
```bash
# Verificar procesos Python
ps aux | grep python

# Ver uso de memoria
free -h

# Ver espacio en disco
df -h

# Verificar puertos abiertos
netstat -tlnp | grep :5000
```

---

## Apéndices

### A. Diccionario de Datos

#### Tabla: usuarios
| Campo | Tipo | Longitud | Nulo | Clave | Descripción |
|-------|------|----------|------|-------|-------------|
| carne | VARCHAR | 20 | NO | PK | Carné estudiantil único |
| nombre | VARCHAR | 100 | NO | | Nombre del usuario |
| apellidos | VARCHAR | 100 | NO | | Apellidos del usuario |
| correo | VARCHAR | 100 | NO | UK | Correo electrónico institucional |
| contraseña | VARCHAR | 255 | NO | | Contraseña encriptada |
| rol | ENUM | | NO | | Rol del usuario (Estudiante, Asistente, Profesora, Administrador) |
| fecha_creacion | TIMESTAMP | | NO | | Fecha de creación del registro |

#### Tabla: solicitudes
| Campo | Tipo | Longitud | Nulo | Clave | Descripción |
|-------|------|----------|------|-------|-------------|
| id | INT | | NO | PK | Identificador único de solicitud |
| carne_estudiante | VARCHAR | 20 | NO | FK | Carné del estudiante solicitante |
| tipo | ENUM | | NO | | Tipo de solicitud (Levantamiento, Inclusion) |
| curso_matricular | VARCHAR | 20 | NO | FK | Código del curso a matricular |
| curso_levantar | VARCHAR | 20 | SÍ | FK | Código del prerequisito a levantar |
| grupo | INT | | SÍ | | Número de grupo para inclusión |
| periodo | ENUM | | NO | | Período académico |
| anho | YEAR | | NO | | Año académico |
| situacion_especial | TEXT | | SÍ | | Justificación del estudiante |
| estado | ENUM | | NO | | Estado de la solicitud |
| retroalimentacion | TEXT | | SÍ | | Comentarios del asistente |
| fecha_solicitud | TIMESTAMP | | NO | | Fecha de creación |
| fecha_actualizacion | TIMESTAMP | | NO | | Fecha de última modificación |

### B. Códigos de Error

#### Errores de Autenticación (4xx)
- **401**: Token JWT inválido o expirado
- **403**: Permisos insuficientes para la operación
- **404**: Usuario no encontrado

#### Errores de Validación (4xx)
- **400**: Datos de entrada inválidos
- **422**: Error de validación de PDF
- **413**: Archivo demasiado grande

#### Errores del Servidor (5xx)
- **500**: Error interno del servidor
- **503**: Servicio no disponible temporalmente

### C. Variables de Entorno

#### Backend
```env
# Base de datos
DB_HOST=localhost
DB_PORT=3306
DB_USER=db_user
DB_PASSWORD=db_password
DB_NAME=levantamiento_requisitos

# JWT
JWT_SECRET_KEY=your-secret-key
JWT_ACCESS_TOKEN_EXPIRES=86400

# Flask
FLASK_ENV=development
FLASK_DEBUG=True

# CORS
CORS_ORIGINS=http://localhost:3000

# Archivos
UPLOAD_FOLDER=uploads
MAX_CONTENT_LENGTH=16777216
```

#### Frontend
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENVIRONMENT=development
GENERATE_SOURCEMAP=false
```

---

*Este manual técnico está sujeto a actualizaciones conforme evolucione el sistema. Mantenga la documentación actualizada con cada cambio significativo en el código.*

**Versión del Manual**: 1.0  
**Última Actualización**: Diciembre 2024  
**Mantenido por**: Equipo de Desarrollo PIS


