import apiClient from './apiClient';

const usuarioService = {
  // Obtener todos los usuarios
  getUsuarios: async () => {
    try {
      console.log('🔄 Cargando todos los usuarios...');
      const response = await apiClient.get('/usuarios');
      console.log(`✅ Usuarios cargados exitosamente (${response.data.length} elementos)`);
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar usuarios: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Obtener usuario por ID
  getUsuarioPorId: async (usuarioId) => {
    try {
      console.log(`🔄 Cargando usuario ${usuarioId}...`);
      const response = await apiClient.get(`/usuarios/${usuarioId}`);
      console.log('✅ Usuario cargado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al cargar usuario: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Buscar usuario por username
  getUsuarioPorUsername: async (username) => {
    try {
      console.log(`🔄 Buscando usuario con username "${username}"...`);
      const response = await apiClient.get(`/usuarios/username/${username}`);
      console.log('✅ Usuario encontrado');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al buscar usuario por username: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Buscar usuario por email
  getUsuarioPorEmail: async (email) => {
    try {
      console.log(`🔄 Buscando usuario con email "${email}"...`);
      const response = await apiClient.get(`/usuarios/email/${encodeURIComponent(email)}`);
      console.log('✅ Usuario encontrado');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al buscar usuario por email: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Crear nuevo usuario
  crearUsuario: async (usuarioData) => {
    try {
      console.log('🔄 Creando nuevo usuario...');
      const response = await apiClient.post('/usuarios', usuarioData);
      console.log('✅ Usuario creado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al crear usuario: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Actualizar usuario
  actualizarUsuario: async (usuarioId, usuarioData) => {
    try {
      console.log(`🔄 Actualizando usuario ${usuarioId}...`);
      const response = await apiClient.put(`/usuarios/${usuarioId}`, usuarioData);
      console.log('✅ Usuario actualizado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al actualizar usuario: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Eliminar usuario
  eliminarUsuario: async (usuarioId) => {
    try {
      console.log(`🔄 Eliminando usuario ${usuarioId}...`);
      await apiClient.delete(`/usuarios/${usuarioId}`);
      console.log('✅ Usuario eliminado exitosamente');
    } catch (error) {
      console.error(`❌ Error al eliminar usuario: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Activar usuario
  activarUsuario: async (usuarioId) => {
    try {
      console.log(`🔄 Activando usuario ${usuarioId}...`);
      const response = await apiClient.patch(`/usuarios/${usuarioId}/activar`);
      console.log('✅ Usuario activado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al activar usuario: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  },

  // Desactivar usuario
  desactivarUsuario: async (usuarioId) => {
    try {
      console.log(`🔄 Desactivando usuario ${usuarioId}...`);
      const response = await apiClient.patch(`/usuarios/${usuarioId}/desactivar`);
      console.log('✅ Usuario desactivado exitosamente');
      return response.data;
    } catch (error) {
      console.error(`❌ Error al desactivar usuario: ${error.response?.data?.message || error.message}`);
      throw error;
    }
  }
};

export default usuarioService;
