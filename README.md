# StoryAI Frontend

Aplicación web React para gestión de historias narrativas. Interfaz frontend que se conecta a una API REST backend en Spring Boot.

## 🚀 Características principales

- **Gestión de usuarios**: Login y manejo de sesiones
- **Dashboard de historias**: Crear, editar y gestionar historias
- **Editor narrativo**: Gestión completa de elementos narrativos:
  - Capítulos y escenas
  - Personajes y localizaciones
  - Arcos argumentales
  - Eventos y líneas temporales
  - Anotaciones
- **Interfaz intuitiva**: Material UI con diseño responsive
- **Validaciones robustas**: Formik + Yup para formularios
- **Gestión de estado**: React Context API

## 🛠️ Stack tecnológico

- **React 18+** con hooks
- **Material UI** para componentes
- **React Router** para navegación
- **Axios** para llamadas API
- **Formik + Yup** para formularios y validaciones
- **React Context** para estado global

## 📋 Prerequisitos

- Node.js 16+ 
- npm o yarn
- Backend API corriendo en `http://localhost:8080`

## 🔧 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repositorio>
   cd StoryAI/FrontEnd
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   - Copiar `.env.example` a `.env`
   - Ajustar la URL del API backend si es necesario:
     ```
     REACT_APP_API_URL=http://localhost:8080/api
     ```

4. **Iniciar la aplicación**
   ```bash
   npm start
   ```

La aplicación estará disponible en `http://localhost:3000`

## 📁 Estructura del proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── historia/       # Componentes específicos de historia
│   ├── ErrorBoundary.js
│   ├── Navbar.js
│   └── ProtectedRoute.js
├── pages/              # Páginas principales
│   ├── LoginPage.js
│   ├── DashboardHistorias.js
│   └── VistaHistoria.js
├── services/           # Servicios API
│   ├── apiClient.js
│   ├── authService.js
│   └── historiaService.js
├── contexts/           # React Contexts
│   ├── AuthContext.js
│   └── HistoriaContext.js
├── hooks/              # Custom hooks
│   └── useNotification.js
├── utils/              # Utilidades
│   ├── constants.js
│   ├── helpers.js
│   └── validations.js
└── App.js              # Componente principal
```

## 🔗 Endpoints del backend

La aplicación consume los siguientes endpoints del backend:

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/validate` - Validar token
- `POST /api/auth/logout` - Cerrar sesión

### Historias
- `GET /api/historias/usuario/{usuarioId}` - Obtener historias del usuario
- `GET /api/historias/{id}` - Obtener historia por ID
- `POST /api/historias` - Crear nueva historia
- `PUT /api/historias/{id}` - Actualizar historia
- `DELETE /api/historias/{id}` - Eliminar historia

### Otros endpoints (por implementar)
- Escenas: `/api/escenas`
- Personajes: `/api/personajes`
- Localizaciones: `/api/localizaciones`
- etc.

## 🚦 Estados de desarrollo

### ✅ Completado
- Estructura base del proyecto
- Configuración de Material UI y React Router
- Sistema de autenticación
- Dashboard de historias
- Context para manejo de estado
- Servicios API base
- Componentes de navegación

### 🚧 En desarrollo
- Editor de escenas
- Gestión de personajes
- Gestión de localizaciones
- Modales de creación/edición

### 📋 Por implementar
- Arcos argumentales
- Eventos y líneas temporales
- Anotaciones
- Vista de resumen completa
- Drag & drop para reordenar
- Búsqueda y filtros
- Exportación de datos

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Coverage
npm run test:coverage
```

## 🏗️ Build para producción

```bash
npm run build
```

## 🔧 Configuración adicional

### Variables de entorno disponibles
- `REACT_APP_API_URL`: URL del backend API
- `REACT_APP_NAME`: Nombre de la aplicación
- `REACT_APP_VERSION`: Versión de la aplicación
- `REACT_APP_DEBUG`: Habilitar logs de debug

### Personalización del tema
El tema de Material UI se puede personalizar en `src/App.js`

## 🐛 Solución de problemas

### Error de CORS
Si hay errores de CORS, verificar que el backend tenga configurado correctamente los origins permitidos.

### Error de conexión API
Verificar que:
1. El backend esté corriendo en el puerto correcto
2. La variable `REACT_APP_API_URL` esté configurada correctamente
3. No haya firewall bloqueando la conexión

## 📝 Notas de desarrollo

- Todos los servicios API incluyen logs automáticos para desarrollo
- Los formularios usan validación con Formik + Yup
- El estado de autenticación se persiste en localStorage
- Los errores se manejan globalmente con interceptors de Axios

## 🔄 Versionado

Versión actual: **v1.0.0**

El archivo `/public/version.txt` debe actualizarse con cada release.

## 👥 Contribución

1. Fork del proyecto
2. Crear rama de feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit de cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

---

**@CareZapato v1.0.0 – Última actualización: 2025-01-29**
