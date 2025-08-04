import apiClient from './apiClient';

const anotacionService = {
  // Obtener todas las anotaciones activas
  getAnotaciones: async () => {
    try {
      console.log('🔄 Cargando todas las anotaciones...');
      const response = await apiClient.get('/anotaciones');
      console.log(`✅ Anotaciones cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar anotaciones: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener anotación por ID
  getAnotacionPorId: async (anotacionId) => {
    try {
      console.log(`🔄 Cargando anotación ${anotacionId}...`);
      const response = await apiClient.get(`/anotaciones/${anotacionId}`);
      console.log('✅ Anotación cargada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar anotación: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener anotaciones por historia
  getAnotacionesPorHistoria: async (historiaId) => {
    try {
      console.log(`🔄 Cargando anotaciones de la historia ${historiaId}...`);
      const response = await apiClient.get(`/anotaciones/historia/${historiaId}`);
      console.log(`✅ Anotaciones cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar anotaciones: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener anotaciones por historia y tipo
  getAnotacionesPorHistoriaYTipo: async (historiaId, tipo) => {
    try {
      console.log(`🔄 Cargando anotaciones tipo "${tipo}" de la historia ${historiaId}...`);
      const response = await apiClient.get(`/anotaciones/historia/${historiaId}/tipo/${tipo}`);
      console.log(`✅ Anotaciones del tipo cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar anotaciones por tipo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nueva anotación
  crearAnotacion: async (anotacionData) => {
    try {
      console.log('🔄 Creando nueva anotación...');
      const response = await apiClient.post('/anotaciones', anotacionData);
      console.log('✅ Anotación creada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear anotación: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar anotación
  actualizarAnotacion: async (anotacionId, anotacionData) => {
    try {
      console.log(`🔄 Actualizando anotación ${anotacionId}...`);
      const response = await apiClient.put(`/anotaciones/${anotacionId}`, anotacionData);
      console.log('✅ Anotación actualizada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar anotación: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar anotación (soft delete)
  eliminarAnotacion: async (anotacionId) => {
    try {
      console.log(`🔄 Eliminando anotación ${anotacionId}...`);
      await apiClient.delete(`/anotaciones/${anotacionId}`);
      console.log('✅ Anotación eliminada exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar anotación: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default anotacionService;
