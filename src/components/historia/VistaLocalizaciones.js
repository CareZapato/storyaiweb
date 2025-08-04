import React from 'react';
import { Typography, Box, Alert } from '@mui/material';

const VistaLocalizaciones = ({ historia }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Localizaciones
      </Typography>
      <Alert severity="info">
        // TODO: Implementar vista de localizaciones
        <br />• Lista de localizaciones/escenarios
        <br />• Crear/editar/eliminar localizaciones
        <br />• Descripción detallada de cada lugar
        <br />• Mapa de ubicaciones (opcional)
        <br />• Escenas que ocurren en cada localización
      </Alert>
    </Box>
  );
};

export default VistaLocalizaciones;
