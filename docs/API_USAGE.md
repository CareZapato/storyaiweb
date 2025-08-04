# API Endpoints - StoryAI Frontend

Esta documentación describe cómo utilizar todos los servicios API disponibles en el frontend de StoryAI.

## 📋 Servicios Disponibles

### 1. **authService** - Autenticación
```javascript
import { authService } from '../services';

// Login
const response = await authService.login({ email, password });

// Validar token
const isValid = await authService.validateToken();

// Logout
await authService.logout();
```

### 2. **historiaService** - Gestión de Historias
```javascript
import { historiaService } from '../services';

// Obtener historias del usuario
const historias = await historiaService.getHistoriasPorUsuario(usuarioId);

// Crear nueva historia
const nuevaHistoria = await historiaService.crearHistoria({
  titulo: 'Mi Historia',
  genero: 'Fantasía',
  resumen: 'Una historia épica...',
  usuarioId: usuarioId
});

// Actualizar historia
const historiaActualizada = await historiaService.actualizarHistoria(historiaId, {
  titulo: 'Nuevo Título',
  estado: 'en_progreso'
});
```

### 3. **capituloService** - Capítulos
```javascript
import { capituloService } from '../services';

// Obtener capítulos de una historia
const capitulos = await capituloService.getCapitulosPorHistoria(historiaId);

// Crear capítulo
const nuevoCapitulo = await capituloService.crearCapitulo({
  titulo: 'Capítulo 1',
  descripcion: 'El inicio de todo',
  numeroCapitulo: 1,
  historiaId: historiaId
});

// Reordenar capítulo
await capituloService.reordenarCapitulo(capituloId, nuevoNumero);
```

### 4. **escenaService** - Escenas
```javascript
import { escenaService } from '../services';

// Obtener escenas de una historia
const escenas = await escenaService.getEscenasPorHistoria(historiaId);

// Crear escena (campos opcionales)
const nuevaEscena = await escenaService.crearEscena({
  titulo: 'El encuentro',
  descripcion: 'Los protagonistas se conocen',
  historiaId: historiaId,
  capituloId: capituloId, // opcional
  localizacionId: localizacionId, // opcional
  arcoId: arcoId // opcional
});

// Buscar escenas
const resultados = await escenaService.buscarEscenas('encuentro');

// Obtener escena con eventos
const escenaCompleta = await escenaService.getEscenaConEventos(escenaId);
```

### 5. **personajeService** - Personajes
```javascript
import { personajeService } from '../services';

// Obtener personajes de una historia
const personajes = await personajeService.getPersonajesPorHistoria(historiaId);

// Filtrar por tipo
const protagonistas = await personajeService.getPersonajesPorHistoriaYTipo(historiaId, 'principal');

// Crear personaje
const nuevoPersonaje = await personajeService.crearPersonaje({
  nombre: 'Juan',
  apellido: 'Pérez',
  descripcion: 'El protagonista de la historia',
  tipo: 'principal',
  edad: 25,
  historiaId: historiaId
});

// Buscar personajes
const resultados = await personajeService.buscarPersonajes(historiaId, 'Juan');
```

### 6. **localizacionService** - Localizaciones
```javascript
import { localizacionService } from '../services';

// Obtener localizaciones de una historia
const localizaciones = await localizacionService.getLocalizacionesPorHistoria(historiaId);

// Crear localización
const nuevaLocalizacion = await localizacionService.crearLocalizacion({
  nombre: 'Cafetería Central',
  descripcion: 'Un acogedor lugar en el centro de la ciudad',
  tipo: 'interior',
  historiaId: historiaId
});

// Filtrar por tipo
const interiores = await localizacionService.getLocalizacionesPorHistoriaYTipo(historiaId, 'interior');
```

### 7. **arcoService** - Arcos Argumentales
```javascript
import { arcoService } from '../services';

// Obtener arcos de una historia
const arcos = await arcoService.getArcosPorHistoria(historiaId);

// Obtener arcos ordenados
const arcosOrdenados = await arcoService.getArcosPorHistoriaOrdenados(historiaId);

// Crear arco
const nuevoArco = await arcoService.crearArco({
  nombre: 'El Viaje del Héroe',
  descripcion: 'El arco principal de la historia',
  orden: 1,
  historiaId: historiaId
});

// Reordenar arco
await arcoService.reordenarArco(arcoId, nuevoOrden);
```

### 8. **eventoService** - Eventos
```javascript
import { eventoService } from '../services';

// Obtener eventos de una escena
const eventos = await eventoService.getEventosPorEscena(escenaId);

// Obtener eventos de un personaje
const eventosPersonaje = await eventoService.getEventosPorPersonaje(personajeId);

// Filtrar por tipo
const acciones = await eventoService.getEventosPorTipo('accion');

// Crear evento
const nuevoEvento = await eventoService.crearEvento({
  titulo: 'Diálogo importante',
  descripcion: 'Una conversación que cambia todo',
  tipo: 'dialogo',
  fecha: new Date(),
  escenaId: escenaId,
  personajeId: personajeId
});
```

### 9. **lineaTemporalService** - Líneas Temporales
```javascript
import { lineaTemporalService } from '../services';

// Obtener líneas temporales de una historia
const lineas = await lineaTemporalService.getLineasTemporalesPorHistoria(historiaId);

// Obtener ordenadas por fecha
const lineasOrdenadas = await lineaTemporalService.getLineasTemporalesPorHistoriaOrdenadas(historiaId);

// Crear línea temporal
const nuevaLinea = await lineaTemporalService.crearLineaTemporal({
  nombre: 'Cronología Principal',
  descripcion: 'La línea de tiempo principal de la historia',
  fechaInicio: new Date('2024-01-01'),
  fechaFin: new Date('2024-12-31'),
  historiaId: historiaId
});
```

### 10. **anotacionService** - Anotaciones
```javascript
import { anotacionService } from '../services';

// Obtener anotaciones de una historia
const anotaciones = await anotacionService.getAnotacionesPorHistoria(historiaId);

// Filtrar por tipo
const ideas = await anotacionService.getAnotacionesPorHistoriaYTipo(historiaId, 'idea');

// Crear anotación
const nuevaAnotacion = await anotacionService.crearAnotacion({
  titulo: 'Idea para el capítulo 5',
  contenido: 'Recordar incluir la escena del parque...',
  tipo: 'idea',
  historiaId: historiaId,
  capituloId: capituloId // opcional
});
```

### 11. **usuarioService** - Usuarios
```javascript
import { usuarioService } from '../services';

// Buscar usuario por email
const usuario = await usuarioService.getUsuarioPorEmail('usuario@email.com');

// Crear usuario
const nuevoUsuario = await usuarioService.crearUsuario({
  nombre: 'Ana',
  apellido: 'García',
  email: 'ana@email.com',
  username: 'anagarcia',
  password: 'password123'
});

// Activar/desactivar usuario
await usuarioService.activarUsuario(usuarioId);
await usuarioService.desactivarUsuario(usuarioId);
```

### 12. **rootService** - Utilidades de Sistema
```javascript
import { rootService } from '../services';

// Inicializar base de datos con datos de ejemplo
await rootService.initializeDatabase();

// Verificar estado de la base de datos
const status = await rootService.getDatabaseStatus();

// Obtener información del proyecto
const info = await rootService.getProjectInfo();

// Obtener información de la API
const apiInfo = await rootService.getApiInfo();

// Resetear base de datos (¡CUIDADO!)
await rootService.resetDatabase();
```

## 🔧 Patrones de Uso Comunes

### Cargar datos al montar componente
```javascript
useEffect(() => {
  const cargarDatos = async () => {
    setLoading(true);
    try {
      const escenas = await escenaService.getEscenasPorHistoria(historiaId);
      setEscenas(escenas);
    } catch (error) {
      setError('Error al cargar escenas');
    } finally {
      setLoading(false);
    }
  };

  cargarDatos();
}, [historiaId]);
```

### Crear nuevo elemento
```javascript
const handleCrearEscena = async (formData) => {
  setSubmitLoading(true);
  try {
    const nuevaEscena = await escenaService.crearEscena({
      ...formData,
      historiaId: historia.id
    });
    setEscenas(prev => [...prev, nuevaEscena]);
    setOpenDialog(false);
    // Mostrar notificación de éxito
  } catch (error) {
    setError('Error al crear escena');
  } finally {
    setSubmitLoading(false);
  }
};
```

### Manejar búsquedas
```javascript
const handleBuscar = async (termino) => {
  if (!termino.trim()) {
    cargarTodos();
    return;
  }
  
  setLoading(true);
  try {
    const resultados = await personajeService.buscarPersonajes(historiaId, termino);
    setPersonajes(resultados);
  } catch (error) {
    setError('Error en búsqueda');
  } finally {
    setLoading(false);
  }
};
```

## 🎯 Consejos de Implementación

1. **Siempre usar try-catch** para manejar errores
2. **Mostrar estados de carga** con `setLoading(true/false)`
3. **Logs automáticos** - todos los servicios incluyen logging
4. **Validación con Formik + Yup** antes de enviar datos
5. **Notificaciones de éxito/error** para feedback del usuario
6. **Actualizar estado local** después de operaciones CRUD
7. **Campos opcionales** - muchas entidades permiten creación flexible

## 🚀 Próximos pasos

1. Implementar los componentes que usen estos servicios
2. Añadir modales de creación/edición
3. Implementar búsqueda y filtros
4. Añadir drag & drop para reordenar
5. Implementar notificaciones globales
6. Añadir cache con React Query (opcional)

¡Todos los servicios están listos para ser utilizados en los componentes!
