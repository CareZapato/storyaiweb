import apiClient from './apiClient';

const personajeService = {
  // Obtener todos los personajes
  getPersonajes: async () => {
    try {
      console.log('🔄 Cargando todos los personajes...');
      const response = await apiClient.get('/personajes');
      console.log(`✅ Personajes cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar personajes: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener personaje por ID
  getPersonajePorId: async (personajeId) => {
    try {
      console.log(`🔄 Cargando personaje ${personajeId}...`);
      const response = await apiClient.get(`/personajes/${personajeId}`);
      console.log('✅ Personaje cargado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar personaje: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener personajes por historia
  getPersonajesPorHistoria: async (historiaId) => {
    try {
      console.log(`🔄 Cargando personajes de la historia ${historiaId}...`);
      const response = await apiClient.get(`/personajes/historia/${historiaId}`);
      console.log(`✅ Personajes cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar personajes: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener personajes por historia y tipo
  getPersonajesPorHistoriaYTipo: async (historiaId, tipo) => {
    try {
      console.log(`🔄 Cargando personajes tipo "${tipo}" de la historia ${historiaId}...`);
      const response = await apiClient.get(`/personajes/historia/${historiaId}/tipo/${tipo}`);
      console.log(`✅ Personajes del tipo cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar personajes por tipo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Buscar personajes por nombre
  buscarPersonajes: async (historiaId, nombre) => {
    try {
      console.log(`🔄 Buscando personajes con nombre "${nombre}" en historia ${historiaId}...`);
      const response = await apiClient.get(`/personajes/search?historiaId=${historiaId}&nombre=${encodeURIComponent(nombre)}`);
      console.log(`✅ Búsqueda completada (${response.data.length} resultados)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error en búsqueda de personajes: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nuevo personaje
  crearPersonaje: async (personajeData) => {
    try {
      console.log('🔄 Creando nuevo personaje...');
      const response = await apiClient.post('/personajes', personajeData);
      console.log('✅ Personaje creado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear personaje: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar personaje
  actualizarPersonaje: async (personajeId, personajeData) => {
    try {
      console.log(`🔄 Actualizando personaje ${personajeId}...`);
      const response = await apiClient.put(`/personajes/${personajeId}`, personajeData);
      console.log('✅ Personaje actualizado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar personaje: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar personaje (soft delete)
  eliminarPersonaje: async (personajeId) => {
    try {
      console.log(`🔄 Eliminando personaje ${personajeId}...`);
      await apiClient.delete(`/personajes/${personajeId}`);
      console.log('✅ Personaje eliminado exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar personaje: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Activar personaje
  activarPersonaje: async (personajeId) => {
    try {
      console.log(`🔄 Activando personaje ${personajeId}...`);
      const response = await apiClient.patch(`/personajes/${personajeId}/activar`);
      console.log('✅ Personaje activado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al activar personaje: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default personajeService;
