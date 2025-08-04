import React from 'react';
import {
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Box
} from '@mui/material';

const VistaResumen = ({ historia }) => {
  const formatearFecha = (fecha) => {
    if (!fecha) return 'Sin fecha';
    return new Date(fecha).toLocaleDateString('es-ES');
  };

  const getEstadoColor = (estado) => {
    switch (estado?.toLowerCase()) {
      case 'borrador': return 'default';
      case 'en_progreso': return 'primary';
      case 'revision': return 'warning';
      case 'terminada': return 'success';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Información General
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Título:
                </Typography>
                <Typography variant="body1">
                  {historia.titulo}
                </Typography>
              </Box>

              {historia.genero && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Género:
                  </Typography>
                  <Chip label={historia.genero} size="small" />
                </Box>
              )}

              {historia.estado && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Estado:
                  </Typography>
                  <Chip 
                    label={historia.estado} 
                    color={getEstadoColor(historia.estado)}
                    size="small" 
                  />
                </Box>
              )}

              {historia.resumen && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Resumen:
                  </Typography>
                  <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                    {historia.resumen}
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Fechas
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Creación:
                </Typography>
                <Typography variant="body2">
                  {formatearFecha(historia.fechaCreacion)}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Última modificación:
                </Typography>
                <Typography variant="body2">
                  {formatearFecha(historia.fechaModificacion)}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Estado:
                </Typography>
                <Typography variant="body2">
                  {historia.activo ? '✅ Activa' : '❌ Inactiva'}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* TODO: Agregar estadísticas cuando tengamos más datos */}
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Estadísticas
              </Typography>
              
              <Typography variant="body2" color="text.secondary">
                // TODO: Implementar contadores de:
                <br />• Capítulos
                <br />• Escenas
                <br />• Personajes
                <br />• Localizaciones
                <br />• Eventos
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default VistaResumen;
