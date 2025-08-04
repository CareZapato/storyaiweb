import apiClient from './apiClient';

const rootService = {
  // Inicializar base de datos con historia de ejemplo
  initializeDatabase: async () => {
    try {
      console.log('🔄 Inicializando base de datos con historia de ejemplo...');
      const response = await apiClient.post('/root/initialize-database');
      console.log('✅ Base de datos inicializada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al inicializar base de datos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Verificar estado de la base de datos
  getDatabaseStatus: async () => {
    try {
      console.log('🔄 Verificando estado de la base de datos...');
      const response = await apiClient.get('/root/database-status');
      console.log('✅ Estado de base de datos obtenido');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al verificar estado de base de datos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Resetear base de datos
  resetDatabase: async () => {
    try {
      console.log('🔄 Reseteando base de datos...');
      const response = await apiClient.delete('/root/reset-database');
      console.log('✅ Base de datos reseteada exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al resetear base de datos: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener información del proyecto
  getProjectInfo: async () => {
    try {
      console.log('🔄 Obteniendo información del proyecto...');
      const response = await apiClient.get('/root/info');
      console.log('✅ Información del proyecto obtenida');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al obtener información del proyecto: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener información de la API
  getApiInfo: async () => {
    try {
      console.log('🔄 Obteniendo información de la API...');
      const response = await apiClient.get('/root/api-info');
      console.log('✅ Información de la API obtenida');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al obtener información de la API: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default rootService;
