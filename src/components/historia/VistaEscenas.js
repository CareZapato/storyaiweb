import React, { useState, useEffect } from 'react';
import {
  Typography,
  Button,
  Box,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Grid,
  IconButton,
  Chip
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  DragIndicator as DragIcon
} from '@mui/icons-material';
import escenaService from '../../services/escenaService';

const VistaEscenas = ({ historia }) => {
  const [escenas, setEscenas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    cargarEscenas();
  }, [historia.id]);

  const cargarEscenas = async () => {
    setLoading(true);
    setError('');
    
    try {
      const escenasData = await escenaService.getEscenasPorHistoria(historia.id);
      setEscenas(escenasData);
    } catch (error) {
      const mensaje = error.response?.data?.message || error.message;
      setError(`Error al cargar escenas: ${mensaje}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCrearEscena = () => {
    // TODO: Implementar modal de creación de escena
    console.log('Crear nueva escena');
  };

  const handleEditarEscena = (escena) => {
    // TODO: Implementar modal de edición de escena
    console.log('Editar escena:', escena);
  };

  const handleEliminarEscena = async (escenaId) => {
    // TODO: Implementar eliminación de escena
    console.log('Eliminar escena:', escenaId);
  };

  const formatearFecha = (fecha) => {
    if (!fecha) return 'Sin fecha';
    return new Date(fecha).toLocaleDateString('es-ES');
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
        <Typography variant="h6" sx={{ ml: 2 }}>
          🔄 Cargando escenas...
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" component="h2">
          Escenas
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCrearEscena}
        >
          Nueva Escena
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {escenas.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No hay escenas creadas
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Las escenas son los bloques fundamentales de tu historia
          </Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={handleCrearEscena}
          >
            Crear Primera Escena
          </Button>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {escenas.map((escena) => (
            <Grid item xs={12} key={escena.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <IconButton size="small" sx={{ mt: 0.5 }}>
                      <DragIcon />
                    </IconButton>
                    
                    <Box sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography variant="h6">
                          {escena.titulo}
                        </Typography>
                        <Chip 
                          label={`Escena ${escena.numeroEscena}`} 
                          size="small" 
                          variant="outlined"
                        />
                        {escena.capituloId && (
                          <Chip 
                            label={`Capítulo ${escena.capituloId}`} 
                            size="small"
                            color="primary"
                          />
                        )}
                      </Box>
                      
                      {escena.descripcion && (
                        <Typography 
                          variant="body2" 
                          color="text.secondary"
                          sx={{ mb: 2 }}
                        >
                          {escena.descripcion}
                        </Typography>
                      )}

                      <Typography variant="caption" color="text.secondary">
                        Creada: {formatearFecha(escena.fechaCreacion)}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton 
                        size="small"
                        onClick={() => handleEditarEscena(escena)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton 
                        size="small" 
                        color="error"
                        onClick={() => handleEliminarEscena(escena.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* TODO: Implementar modales para crear/editar escenas */}
    </Box>
  );
};

export default VistaEscenas;
