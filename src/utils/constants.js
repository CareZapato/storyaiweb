// Constantes de la aplicación

export const ESTADOS_HISTORIA = {
  BORRADOR: 'borrador',
  EN_PROGRESO: 'en_progreso',
  REVISION: 'revision',
  TERMINADA: 'terminada'
};

export const TIPOS_PERSONAJE = {
  PRINCIPAL: 'principal',
  SECUNDARIO: 'secundario',
  TERCIARIO: 'terciario',
  ANTAGONISTA: 'antagonista',
  MENTOR: 'mentor'
};

export const TIPOS_EVENTO = {
  ACCION: 'accion',
  DIALOGO: 'dialogo',
  FLASHBACK: 'flashback',
  CLIMAX: 'climax',
  RESOLUCION: 'resolucion'
};

export const TIPOS_LOCALIZACION = {
  INTERIOR: 'interior',
  EXTERIOR: 'exterior',
  URBANO: 'urbano',
  RURAL: 'rural',
  FICTICIO: 'ficticio',
  REAL: 'real'
};

export const TIPOS_ANOTACION = {
  GENERAL: 'general',
  PERSONAJE: 'personaje',
  TRAMA: 'trama',
  INVESTIGACION: 'investigacion',
  IDEA: 'idea',
  RECORDATORIO: 'recordatorio'
};

export const MENSAJES = {
  CARGANDO: {
    HISTORIAS: '🔄 Cargando historias...',
    HISTORIA: '🔄 Cargando historia...',
    CAPITULOS: '🔄 Cargando capítulos...',
    ESCENAS: '🔄 Cargando escenas...',
    PERSONAJES: '🔄 Cargando personajes...',
    LOCALIZACIONES: '🔄 Cargando localizaciones...',
    ARCOS: '🔄 Cargando arcos argumentales...',
    EVENTOS: '🔄 Cargando eventos...',
    LINEAS_TEMPORALES: '🔄 Cargando líneas temporales...',
    ANOTACIONES: '🔄 Cargando anotaciones...'
  },
  EXITO: {
    HISTORIA_CREADA: '✅ Historia creada exitosamente',
    HISTORIA_ACTUALIZADA: '✅ Historia actualizada exitosamente',
    HISTORIA_ELIMINADA: '✅ Historia eliminada exitosamente',
    CAPITULO_CREADO: '✅ Capítulo creado exitosamente',
    CAPITULO_ACTUALIZADO: '✅ Capítulo actualizado exitosamente',
    ESCENA_CREADA: '✅ Escena creada exitosamente',
    ESCENA_ACTUALIZADA: '✅ Escena actualizada exitosamente',
    PERSONAJE_CREADO: '✅ Personaje creado exitosamente',
    PERSONAJE_ACTUALIZADO: '✅ Personaje actualizado exitosamente',
    LOCALIZACION_CREADA: '✅ Localización creada exitosamente',
    LOCALIZACION_ACTUALIZADA: '✅ Localización actualizada exitosamente',
    ARCO_CREADO: '✅ Arco argumental creado exitosamente',
    ARCO_ACTUALIZADO: '✅ Arco argumental actualizado exitosamente',
    EVENTO_CREADO: '✅ Evento creado exitosamente',
    EVENTO_ACTUALIZADO: '✅ Evento actualizado exitosamente',
    LINEA_TEMPORAL_CREADA: '✅ Línea temporal creada exitosamente',
    LINEA_TEMPORAL_ACTUALIZADA: '✅ Línea temporal actualizada exitosamente',
    ANOTACION_CREADA: '✅ Anotación creada exitosamente',
    ANOTACION_ACTUALIZADA: '✅ Anotación actualizada exitosamente'
  },
  ERROR: {
    CARGAR_HISTORIAS: '❌ Error al cargar historias',
    CARGAR_HISTORIA: '❌ Error al cargar historia',
    CREAR_HISTORIA: '❌ Error al crear historia',
    ACTUALIZAR_HISTORIA: '❌ Error al actualizar historia',
    ELIMINAR_HISTORIA: '❌ Error al eliminar historia',
    CARGAR_CAPITULOS: '❌ Error al cargar capítulos',
    CARGAR_ESCENAS: '❌ Error al cargar escenas',
    CARGAR_PERSONAJES: '❌ Error al cargar personajes',
    CARGAR_LOCALIZACIONES: '❌ Error al cargar localizaciones',
    CARGAR_ARCOS: '❌ Error al cargar arcos argumentales',
    CARGAR_EVENTOS: '❌ Error al cargar eventos',
    CARGAR_LINEAS_TEMPORALES: '❌ Error al cargar líneas temporales',
    CARGAR_ANOTACIONES: '❌ Error al cargar anotaciones',
    CONEXION_API: '❌ Error de conexión con el servidor',
    NO_AUTORIZADO: '❌ No tienes permisos para realizar esta acción',
    SESION_EXPIRADA: '❌ Tu sesión ha expirado, por favor inicia sesión nuevamente'
  }
};

export const VALIDACIONES = {
  TITULO_MIN: 3,
  TITULO_MAX: 100,
  RESUMEN_MAX: 1000,
  DESCRIPCION_MAX: 500,
  NOMBRE_MIN: 2,
  NOMBRE_MAX: 50,
  CONTENIDO_ANOTACION_MAX: 5000,
  USERNAME_MIN: 3,
  USERNAME_MAX: 20,
  PASSWORD_MIN: 6,
  EDAD_MIN: 0,
  EDAD_MAX: 200
};

export const RUTAS = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  HISTORIA: '/historia/:historiaId',
  PERFIL: '/perfil'
};

export const COLORES_ESTADO = {
  borrador: 'default',
  en_progreso: 'primary',
  revision: 'warning',
  terminada: 'success'
};

export const COLORES_TIPO_PERSONAJE = {
  principal: 'primary',
  secundario: 'secondary',
  terciario: 'default',
  antagonista: 'error',
  mentor: 'success'
};

export const COLORES_TIPO_EVENTO = {
  accion: 'error',
  dialogo: 'primary',
  flashback: 'warning',
  climax: 'secondary',
  resolucion: 'success'
};
