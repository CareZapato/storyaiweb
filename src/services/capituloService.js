import apiClient from './apiClient';

const capituloService = {
  // Obtener todos los capítulos
  getCapitulos: async () => {
    try {
      console.log('🔄 Cargando todos los capítulos...');
      const response = await apiClient.get('/capitulos');
      console.log(`✅ Capítulos cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar capítulos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener capítulo por ID
  getCapituloPorId: async (capituloId) => {
    try {
      console.log(`🔄 Cargando capítulo ${capituloId}...`);
      const response = await apiClient.get(`/capitulos/${capituloId}`);
      console.log('✅ Capítulo cargado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar capítulo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener capítulos por historia
  getCapitulosPorHistoria: async (historiaId) => {
    try {
      console.log(`🔄 Cargando capítulos de la historia ${historiaId}...`);
      const response = await apiClient.get(`/capitulos/historia/${historiaId}`);
      console.log(`✅ Capítulos cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar capítulos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nuevo capítulo
  crearCapitulo: async (capituloData) => {
    try {
      console.log('🔄 Creando nuevo capítulo...');
      const response = await apiClient.post('/capitulos', capituloData);
      console.log('✅ Capítulo creado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear capítulo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear capítulo directamente vinculado a historia
  crearCapituloEnHistoria: async (historiaId, capituloData) => {
    try {
      console.log(`🔄 Creando capítulo en historia ${historiaId}...`);
      const response = await apiClient.post(`/capitulos/historia/${historiaId}`, capituloData);
      console.log('✅ Capítulo creado exitosamente en historia');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear capítulo en historia: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar capítulo
  actualizarCapitulo: async (capituloId, capituloData) => {
    try {
      console.log(`🔄 Actualizando capítulo ${capituloId}...`);
      const response = await apiClient.put(`/capitulos/${capituloId}`, capituloData);
      console.log('✅ Capítulo actualizado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar capítulo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar capítulo (soft delete)
  eliminarCapitulo: async (capituloId) => {
    try {
      console.log(`🔄 Eliminando capítulo ${capituloId}...`);
      await apiClient.delete(`/capitulos/${capituloId}`);
      console.log('✅ Capítulo eliminado exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar capítulo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Reordenar capítulo
  reordenarCapitulo: async (capituloId, nuevoNumero) => {
    try {
      console.log(`🔄 Reordenando capítulo ${capituloId} a número ${nuevoNumero}...`);
      const response = await apiClient.patch(`/capitulos/${capituloId}/reorder?nuevoNumero=${nuevoNumero}`);
      console.log('✅ Capítulo reordenado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al reordenar capítulo: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Endpoint de prueba
  testCapitulos: async () => {
    try {
      console.log('🔄 Ejecutando test de capítulos...');
      const response = await apiClient.get('/capitulos/test');
      console.log('✅ Test de capítulos completado');
      return response.data;
    } catch (error) {
      console.error(`❌ Error en test de capítulos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default capituloService;
