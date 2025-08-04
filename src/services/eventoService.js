import apiClient from './apiClient';

const eventoService = {
  // Obtener todos los eventos
  getEventos: async () => {
    try {
      console.log('🔄 Cargando todos los eventos...');
      const response = await apiClient.get('/eventos');
      console.log(`✅ Eventos cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar eventos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener evento por ID
  getEventoPorId: async (eventoId) => {
    try {
      console.log(`🔄 Cargando evento ${eventoId}...`);
      const response = await apiClient.get(`/eventos/${eventoId}`);
      console.log('✅ Evento cargado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar evento: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener eventos por escena
  getEventosPorEscena: async (escenaId) => {
    try {
      console.log(`🔄 Cargando eventos de la escena ${escenaId}...`);
      const response = await apiClient.get(`/eventos/escena/${escenaId}`);
      console.log(`✅ Eventos de la escena cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar eventos de la escena: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener eventos por personaje
  getEventosPorPersonaje: async (personajeId) => {
    try {
      console.log(`🔄 Cargando eventos del personaje ${personajeId}...`);
      const response = await apiClient.get(`/eventos/personaje/${personajeId}`);
      console.log(`✅ Eventos del personaje cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar eventos del personaje: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener eventos por tipo
  getEventosPorTipo: async (tipo) => {
    try {
      console.log(`🔄 Cargando eventos del tipo "${tipo}"...`);
      const response = await apiClient.get(`/eventos/tipo/${tipo}`);
      console.log(`✅ Eventos del tipo cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar eventos por tipo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener eventos por línea temporal
  getEventosPorLineaTemporal: async (lineaTemporalId) => {
    try {
      console.log(`🔄 Cargando eventos de la línea temporal ${lineaTemporalId}...`);
      const response = await apiClient.get(`/eventos/linea-temporal/${lineaTemporalId}`);
      console.log(`✅ Eventos de la línea temporal cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar eventos de la línea temporal: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Buscar eventos
  buscarEventos: async (escenaId, titulo) => {
    try {
      console.log(`🔄 Buscando eventos con título "${titulo}" en escena ${escenaId}...`);
      const response = await apiClient.get(`/eventos/search?escenaId=${escenaId}&titulo=${encodeURIComponent(titulo)}`);
      console.log(`✅ Búsqueda de eventos completada (${response.data.length} resultados)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error en búsqueda de eventos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nuevo evento
  crearEvento: async (eventoData) => {
    try {
      console.log('🔄 Creando nuevo evento...');
      const response = await apiClient.post('/eventos', eventoData);
      console.log('✅ Evento creado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear evento: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar evento
  actualizarEvento: async (eventoId, eventoData) => {
    try {
      console.log(`🔄 Actualizando evento ${eventoId}...`);
      const response = await apiClient.put(`/eventos/${eventoId}`, eventoData);
      console.log('✅ Evento actualizado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar evento: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar evento (soft delete)
  eliminarEvento: async (eventoId) => {
    try {
      console.log(`🔄 Eliminando evento ${eventoId}...`);
      await apiClient.delete(`/eventos/${eventoId}`);
      console.log('✅ Evento eliminado exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar evento: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Activar evento
  activarEvento: async (eventoId) => {
    try {
      console.log(`🔄 Activando evento ${eventoId}...`);
      const response = await apiClient.patch(`/eventos/${eventoId}/activar`);
      console.log('✅ Evento activado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al activar evento: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default eventoService;
