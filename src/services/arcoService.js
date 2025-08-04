import apiClient from './apiClient';

const arcoService = {
  // Obtener todos los arcos
  getArcos: async () => {
    try {
      console.log('🔄 Cargando todos los arcos argumentales...');
      const response = await apiClient.get('/arcos');
      console.log(`✅ Arcos cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar arcos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener arco por ID
  getArcoPorId: async (arcoId) => {
    try {
      console.log(`🔄 Cargando arco argumental ${arcoId}...`);
      const response = await apiClient.get(`/arcos/${arcoId}`);
      console.log('✅ Arco cargado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar arco: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener arcos por historia
  getArcosPorHistoria: async (historiaId) => {
    try {
      console.log(`🔄 Cargando arcos de la historia ${historiaId}...`);
      const response = await apiClient.get(`/arcos/historia/${historiaId}`);
      console.log(`✅ Arcos cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar arcos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener arcos por historia ordenados
  getArcosPorHistoriaOrdenados: async (historiaId) => {
    try {
      console.log(`🔄 Cargando arcos ordenados de la historia ${historiaId}...`);
      const response = await apiClient.get(`/arcos/historia/${historiaId}/ordenados`);
      console.log(`✅ Arcos ordenados cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar arcos ordenados: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Buscar arcos por nombre
  buscarArcos: async (historiaId, nombre) => {
    try {
      console.log(`🔄 Buscando arcos con nombre "${nombre}" en historia ${historiaId}...`);
      const response = await apiClient.get(`/arcos/search?historiaId=${historiaId}&nombre=${encodeURIComponent(nombre)}`);
      console.log(`✅ Búsqueda de arcos completada (${response.data.length} resultados)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error en búsqueda de arcos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nuevo arco
  crearArco: async (arcoData) => {
    try {
      console.log('🔄 Creando nuevo arco argumental...');
      const response = await apiClient.post('/arcos', arcoData);
      console.log('✅ Arco creado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear arco: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar arco
  actualizarArco: async (arcoId, arcoData) => {
    try {
      console.log(`🔄 Actualizando arco ${arcoId}...`);
      const response = await apiClient.put(`/arcos/${arcoId}`, arcoData);
      console.log('✅ Arco actualizado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar arco: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Reordenar arco
  reordenarArco: async (arcoId, nuevoOrden) => {
    try {
      console.log(`🔄 Reordenando arco ${arcoId} a posición ${nuevoOrden}...`);
      const response = await apiClient.patch(`/arcos/${arcoId}/reordenar?nuevoOrden=${nuevoOrden}`);
      console.log('✅ Arco reordenado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al reordenar arco: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar arco (soft delete)
  eliminarArco: async (arcoId) => {
    try {
      console.log(`🔄 Eliminando arco ${arcoId}...`);
      await apiClient.delete(`/arcos/${arcoId}`);
      console.log('✅ Arco eliminado exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar arco: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Activar arco
  activarArco: async (arcoId) => {
    try {
      console.log(`🔄 Activando arco ${arcoId}...`);
      const response = await apiClient.patch(`/arcos/${arcoId}/activar`);
      console.log('✅ Arco activado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al activar arco: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default arcoService;
