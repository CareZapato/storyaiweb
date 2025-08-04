import apiClient from './apiClient';

const escenaService = {
  // Obtener todas las escenas activas
  getEscenas: async () => {
    try {
      console.log('🔄 Cargando todas las escenas...');
      const response = await apiClient.get('/escenas');
      console.log(`✅ Escenas cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar escenas: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener escena por ID
  getEscenaPorId: async (escenaId) => {
    try {
      console.log(`🔄 Cargando escena ${escenaId}...`);
      const response = await apiClient.get(`/escenas/${escenaId}`);
      console.log('✅ Escena cargada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar escena: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener escenas por historia
  getEscenasPorHistoria: async (historiaId) => {
    try {
      console.log(`🔄 Cargando escenas de la historia ${historiaId}...`);
      const response = await apiClient.get(`/escenas/historia/${historiaId}`);
      console.log(`✅ Escenas cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar escenas: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener escenas por capítulo
  getEscenasPorCapitulo: async (capituloId) => {
    try {
      console.log(`🔄 Cargando escenas del capítulo ${capituloId}...`);
      const response = await apiClient.get(`/escenas/capitulo/${capituloId}`);
      console.log(`✅ Escenas del capítulo cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar escenas del capítulo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener escenas por localización
  getEscenasPorLocalizacion: async (localizacionId) => {
    try {
      console.log(`🔄 Cargando escenas de la localización ${localizacionId}...`);
      const response = await apiClient.get(`/escenas/localizacion/${localizacionId}`);
      console.log(`✅ Escenas de la localización cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar escenas de la localización: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener escenas por arco
  getEscenasPorArco: async (arcoId) => {
    try {
      console.log(`🔄 Cargando escenas del arco ${arcoId}...`);
      const response = await apiClient.get(`/escenas/arco/${arcoId}`);
      console.log(`✅ Escenas del arco cargadas exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar escenas del arco: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Buscar escenas por título
  buscarEscenas: async (titulo) => {
    try {
      console.log(`🔄 Buscando escenas con título: "${titulo}"...`);
      const response = await apiClient.get(`/escenas/search?titulo=${encodeURIComponent(titulo)}`);
      console.log(`✅ Búsqueda completada (${response.data.length} resultados)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error en búsqueda de escenas: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener escena con eventos
  getEscenaConEventos: async (escenaId) => {
    try {
      console.log(`🔄 Cargando escena ${escenaId} con eventos...`);
      const response = await apiClient.get(`/escenas/${escenaId}/con-eventos`);
      console.log('✅ Escena con eventos cargada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar escena con eventos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nueva escena
  crearEscena: async (escenaData) => {
    try {
      console.log('🔄 Creando nueva escena...');
      const response = await apiClient.post('/escenas', escenaData);
      console.log('✅ Escena creada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear escena: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar escena
  actualizarEscena: async (escenaId, escenaData) => {
    try {
      console.log(`🔄 Actualizando escena ${escenaId}...`);
      const response = await apiClient.put(`/escenas/${escenaId}`, escenaData);
      console.log('✅ Escena actualizada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar escena: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar escena (soft delete)
  eliminarEscena: async (escenaId) => {
    try {
      console.log(`🔄 Eliminando escena ${escenaId}...`);
      await apiClient.delete(`/escenas/${escenaId}`);
      console.log('✅ Escena eliminada exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar escena: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Reordenar escena
  reordenarEscena: async (escenaId, nuevoOrden) => {
    try {
      console.log(`🔄 Reordenando escena ${escenaId} a posición ${nuevoOrden}...`);
      const response = await apiClient.patch(`/escenas/${escenaId}/reordenar?nuevoOrden=${nuevoOrden}`);
      console.log('✅ Escena reordenada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al reordenar escena: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default escenaService;
