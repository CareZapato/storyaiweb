🧠 Descripción general
Este proyecto es una aplicación web en React que permite a autores y creadores gestionar historias narrativas complejas. Está conectada a una API backend en Spring Boot con PostgreSQL y permite la creación, visualización y edición de historias, escenas, arcos, personajes, eventos, localizaciones, anotaciones y líneas temporales.

📐 Estructura de carpetas esperada
bash
Copiar
Editar
/src
  /components      → Componentes visuales reutilizables (botones, formularios, etc.)
  /pages           → Vistas principales (Login, Dashboard, Historia, etc.)
  /services        → Servicios para llamadas a API (axios)
  /contexts        → React Contexts (usuario, historia activa, etc.)
  /hooks           → Custom hooks reutilizables
  /utils           → Utilidades generales (formatos, validaciones, constantes)
  /assets          → Imágenes, íconos, logos
  /routes          → Definición de rutas (React Router)
  /styles          → Estilos globales o por módulo (si aplica)
🔒 Manejo de sesión y usuarios
Usar React Context para mantener la información del usuario logueado.

El login debe generar un sessionToken o userId que se guarda en localStorage.

Todos los servicios que consultan la API deben incluir el identificador del usuario si aplica.

🧩 Reglas de componentes y vistas
Separar claramente componentes visuales (/components) de vistas funcionales (/pages).

Cada page debe importar sus componentes, no realizar demasiada lógica en JSX.

Formularios deben usar Formik + Yup.

Validaciones deben estar centralizadas si son compartidas.

Los componentes deben ser autónomos y reutilizables.

🔁 Interacción con la API
Todos los servicios deben estar en /services, agrupados por entidad: historiaService.js, escenaService.js, etc.

Usar axios con interceptor para errores y token de sesión si aplica.

Todos los endpoints deben tener logs claros en consola para desarrollo (entradas y resultados).

Seguir la estructura de respuesta del backend: usar campos como activo, fechaModificacion, etc.

Mostrar mensajes claros al usuario en caso de error o éxito.

📅 Gestión de entidades narrativas
Cada historia puede tener:

Capítulos

Escenas (pueden existir sin capítulo)

Arcos argumentales

Personajes

Localizaciones

Eventos

Anotaciones

Línea temporal

La UI debe permitir que cualquier entidad pueda crearse de forma flexible (sin requerir relaciones inmediatamente), pero se deben poder asignar después mediante edición.

🧼 Buenas prácticas
Toda vista que llame un endpoint debe mostrar un mensaje inicial como:

"🔄 Cargando escenas de la historia..."
Y luego:
"✅ Escenas cargadas exitosamente (12 elementos)"
O:
"❌ Error al cargar escenas: [mensaje]"

Componentes deben ser probados visualmente. Se recomienda dejar comentarios // TODO: para mejoras futuras si se detectan posibles optimizaciones.

🔧 Versión del frontend y mantenimiento
En cada actualización mayor del proyecto, se debe modificar el archivo /public/version.txt y el componente del footer debe mostrar:

@CareZapato v1.3.4 – Última actualización: 2025-07-28

Cada endpoint nuevo o modificado en el backend debe reflejarse también en:

El archivo /services/*.js correspondiente.

La vista relacionada.

Y opcionalmente, en /docs/postman_collection.json si se usa Postman de referencia.

🧪 Futuras integraciones (idea)
Modo visual de storyboard (drag & drop de escenas).

Modo lectura/navegación de historia terminada.

Soporte multiusuario (autores compartidos).

Vista estadística del contenido narrativo.