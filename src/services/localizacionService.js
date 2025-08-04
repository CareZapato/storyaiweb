import apiClient from './apiClient';

const localizacionService = {
  // Obtener todas las localizaciones
  getLocalizaciones: async () => {
    try {
      console.log('🔄 Cargando todas las localizaciones...');
      const response = await apiClient.get('/localizaciones');
      console.log(`✅ Localizaciones cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar localizaciones: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener localización por ID
  getLocalizacionPorId: async (localizacionId) => {
    try {
      console.log(`🔄 Cargando localización ${localizacionId}...`);
      const response = await apiClient.get(`/localizaciones/${localizacionId}`);
      console.log('✅ Localización cargada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar localización: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener localizaciones por historia
  getLocalizacionesPorHistoria: async (historiaId) => {
    try {
      console.log(`🔄 Cargando localizaciones de la historia ${historiaId}...`);
      const response = await apiClient.get(`/localizaciones/historia/${historiaId}`);
      console.log(`✅ Localizaciones cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar localizaciones: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener localizaciones por historia y tipo
  getLocalizacionesPorHistoriaYTipo: async (historiaId, tipo) => {
    try {
      console.log(`🔄 Cargando localizaciones tipo "${tipo}" de la historia ${historiaId}...`);
      const response = await apiClient.get(`/localizaciones/historia/${historiaId}/tipo/${tipo}`);
      console.log(`✅ Localizaciones del tipo cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar localizaciones por tipo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Buscar localizaciones por nombre
  buscarLocalizaciones: async (historiaId, nombre) => {
    try {
      console.log(`🔄 Buscando localizaciones con nombre "${nombre}" en historia ${historiaId}...`);
      const response = await apiClient.get(`/localizaciones/search?historiaId=${historiaId}&nombre=${encodeURIComponent(nombre)}`);
      console.log(`✅ Búsqueda completada (${response.data.length} resultados)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error en búsqueda de localizaciones: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nueva localización
  crearLocalizacion: async (localizacionData) => {
    try {
      console.log('🔄 Creando nueva localización...');
      const response = await apiClient.post('/localizaciones', localizacionData);
      console.log('✅ Localización creada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear localización: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar localización
  actualizarLocalizacion: async (localizacionId, localizacionData) => {
    try {
      console.log(`🔄 Actualizando localización ${localizacionId}...`);
      const response = await apiClient.put(`/localizaciones/${localizacionId}`, localizacionData);
      console.log('✅ Localización actualizada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar localización: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar localización (soft delete)
  eliminarLocalizacion: async (localizacionId) => {
    try {
      console.log(`🔄 Eliminando localización ${localizacionId}...`);
      await apiClient.delete(`/localizaciones/${localizacionId}`);
      console.log('✅ Localización eliminada exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar localización: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Activar localización
  activarLocalizacion: async (localizacionId) => {
    try {
      console.log(`🔄 Activando localización ${localizacionId}...`);
      const response = await apiClient.patch(`/localizaciones/${localizacionId}/activar`);
      console.log('✅ Localización activada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al activar localización: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default localizacionService;
