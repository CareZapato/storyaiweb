import apiClient from './apiClient';

const lineaTemporalService = {
  // Obtener todas las líneas temporales activas
  getLineasTemporales: async () => {
    try {
      console.log('🔄 Cargando todas las líneas temporales...');
      const response = await apiClient.get('/lineas-temporales');
      console.log(`✅ Líneas temporales cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar líneas temporales: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener línea temporal por ID
  getLineaTemporalPorId: async (lineaTemporalId) => {
    try {
      console.log(`🔄 Cargando línea temporal ${lineaTemporalId}...`);
      const response = await apiClient.get(`/lineas-temporales/${lineaTemporalId}`);
      console.log('✅ Línea temporal cargada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar línea temporal: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener líneas temporales por historia
  getLineasTemporalesPorHistoria: async (historiaId) => {
    try {
      console.log(`🔄 Cargando líneas temporales de la historia ${historiaId}...`);
      const response = await apiClient.get(`/lineas-temporales/historia/${historiaId}`);
      console.log(`✅ Líneas temporales cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar líneas temporales: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener líneas temporales por historia ordenadas
  getLineasTemporalesPorHistoriaOrdenadas: async (historiaId) => {
    try {
      console.log(`🔄 Cargando líneas temporales ordenadas de la historia ${historiaId}...`);
      const response = await apiClient.get(`/lineas-temporales/historia/${historiaId}/ordenadas`);
      console.log(`✅ Líneas temporales ordenadas cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar líneas temporales ordenadas: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Buscar líneas temporales por nombre
  buscarLineasTemporales: async (historiaId, nombre) => {
    try {
      console.log(`🔄 Buscando líneas temporales con nombre "${nombre}" en historia ${historiaId}...`);
      const response = await apiClient.get(`/lineas-temporales/search?historiaId=${historiaId}&nombre=${encodeURIComponent(nombre)}`);
      console.log(`✅ Búsqueda de líneas temporales completada (${response.data.length} resultados)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error en búsqueda de líneas temporales: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nueva línea temporal
  crearLineaTemporal: async (lineaTemporalData) => {
    try {
      console.log('🔄 Creando nueva línea temporal...');
      const response = await apiClient.post('/lineas-temporales', lineaTemporalData);
      console.log('✅ Línea temporal creada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear línea temporal: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar línea temporal
  actualizarLineaTemporal: async (lineaTemporalId, lineaTemporalData) => {
    try {
      console.log(`🔄 Actualizando línea temporal ${lineaTemporalId}...`);
      const response = await apiClient.put(`/lineas-temporales/${lineaTemporalId}`, lineaTemporalData);
      console.log('✅ Línea temporal actualizada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar línea temporal: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar línea temporal (soft delete)
  eliminarLineaTemporal: async (lineaTemporalId) => {
    try {
      console.log(`🔄 Eliminando línea temporal ${lineaTemporalId}...`);
      await apiClient.delete(`/lineas-temporales/${lineaTemporalId}`);
      console.log('✅ Línea temporal eliminada exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar línea temporal: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Activar línea temporal
  activarLineaTemporal: async (lineaTemporalId) => {
    try {
      console.log(`🔄 Activando línea temporal ${lineaTemporalId}...`);
      const response = await apiClient.patch(`/lineas-temporales/${lineaTemporalId}/activar`);
      console.log('✅ Línea temporal activada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al activar línea temporal: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default lineaTemporalService;
