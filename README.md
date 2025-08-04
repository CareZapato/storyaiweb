# 📚 StoryAI Web

**Interactive Narrative Writing Tool** - A React frontend application for managing narrative stories with comprehensive writing tools.

[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![Material-UI](https://img.shields.io/badge/Material--UI-5+-blue.svg)](https://mui.com/)
[![Vite](https://img.shields.io/badge/Vite-4+-yellow.svg)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

## 🚀 Features

- **👤 User Authentication**: Email/password login with persistent sessions
- **📖 Story Dashboard**: Create, edit, and manage multiple stories
- **✍️ Narrative Editor**: Complete story management tools:
  - 📑 Chapters and scenes
  - 🎭 Characters and locations
  - 📈 Story arcs
  - ⏰ Events and timelines
  - 📝 Annotations and notes
- **🎨 Modern UI**: Material UI with responsive design
- **✅ Form Validation**: Robust validation with Formik + Yup
- **🔄 State Management**: React Context API for global state

## 🛠️ Tech Stack

- **React 18+** with hooks
- **Material UI** for components
- **React Router** for navigation
- **Axios** for API calls
- **Formik + Yup** for forms and validation
- **Vite** for build tooling
- **React Context** for state management

## 📋 Prerequisites

- Node.js 16+ 
- npm o yarn
- Backend API corriendo en `http://localhost:8080`

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/CareZapato/StoryAIweb.git
   cd StoryAIweb
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   - Create a `.env` file in the root directory
   - Configure the backend API URL (optional):
     ```
     REACT_APP_API_URL=http://localhost:8080/api
     ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173`
   - Use any email/password to login (development mode)

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── auth/           # Authentication components
│   └── historia/       # Story management components
├── contexts/           # React context providers
├── hooks/              # Custom React hooks
├── pages/              # Main page components
├── services/           # API service layer
└── utils/              # Utility functions
```

## 🔑 Authentication

Currently in **development mode** - accepts any email/password combination for login. This allows for easy testing and development without backend dependencies.

## 🌐 API Integration

The application includes a complete service layer with 13 API services ready for backend integration:

- User management
- Story CRUD operations
- Character management
- Location management
- Chapter and scene management
- Story arcs and events
- Timeline management
- Annotations

## 🚀 Build for Production

```bash
npm run build
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**CareZapato** - [GitHub Profile](https://github.com/CareZapato)

## 📞 Support

If you encounter any issues or have questions, please [open an issue](https://github.com/CareZapato/StoryAIweb/issues) on GitHub.

---

⭐ **Star this repo** if you find it helpful!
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
