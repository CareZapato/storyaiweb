import apiClient from './apiClient';

const authService = {
  // Login de usuario
  login: async (credentials) => {
    try {
      console.log('🔄 Iniciando sesión...');
      const response = await apiClient.post('/auth/login', credentials);
      console.log('✅ Login exitoso');
      return response.data;
    } catch (error) {
      console.error('❌ Error en login:', error.response?.data?.message || error.message);
      throw error;
    }
  },

  // Validar token existente
  validateToken: async () => {
    try {
      console.log('🔄 Validando token...');
      const response = await apiClient.get('/auth/validate');
      console.log('✅ Token válido');
      return response.data;
    } catch (error) {
      console.error('❌ Token inválido:', error.response?.data?.message || error.message);
      throw error;
    }
  },

  // Logout
  logout: async () => {
    try {
      console.log('🔄 Cerrando sesión...');
      await apiClient.post('/auth/logout');
      console.log('✅ Sesión cerrada');
    } catch (error) {
      console.error('❌ Error en logout:', error.response?.data?.message || error.message);
      // No lanzar error, permitir logout local
    }
  }
};

export default authService;
