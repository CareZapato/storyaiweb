import apiClient from './apiClient';

const historiaService = {
  // Obtener todas las historias del usuario
  getHistoriasPorUsuario: async (usuarioId) => {
    try {
      console.log(`🔄 Cargando historias del usuario ${usuarioId}...`);
      const response = await apiClient.get(`/historias/usuario/${usuarioId}`);
      console.log(`✅ Historias cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar historias: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener una historia por ID
  getHistoriaPorId: async (historiaId) => {
    try {
      console.log(`🔄 Cargando historia ${historiaId}...`);
      const response = await apiClient.get(`/historias/${historiaId}`);
      console.log('✅ Historia cargada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar historia: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nueva historia
  crearHistoria: async (historiaData) => {
    try {
      console.log('🔄 Creando nueva historia...');
      const response = await apiClient.post('/historias', historiaData);
      console.log('✅ Historia creada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear historia: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar historia
  actualizarHistoria: async (historiaId, historiaData) => {
    try {
      console.log(`🔄 Actualizando historia ${historiaId}...`);
      const response = await apiClient.put(`/historias/${historiaId}`, historiaData);
      console.log('✅ Historia actualizada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar historia: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar historia (soft delete)
  eliminarHistoria: async (historiaId) => {
    try {
      console.log(`🔄 Eliminando historia ${historiaId}...`);
      await apiClient.delete(`/historias/${historiaId}`);
      console.log('✅ Historia eliminada exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar historia: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Reactivar historia
  reactivarHistoria: async (historiaId) => {
    try {
      console.log(`🔄 Reactivando historia ${historiaId}...`);
      const response = await apiClient.put(`/historias/${historiaId}/reactivar`);
      console.log('✅ Historia reactivada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al reactivar historia: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default historiaService;
