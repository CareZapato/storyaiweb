import React from 'react';
import { Typography, Box, Alert } from '@mui/material';

const VistaLineasTemporales = ({ historia }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Líneas Temporales
      </Typography>
      <Alert severity="info">
        // TODO: Implementar vista de líneas temporales
        <br />• Crear múltiples líneas temporales
        <br />• Visualización cronológica de eventos
        <br />• Sincronización entre diferentes líneas temporales
        <br />• Fechas absolutas y relativas
        <br />• Vista de calendario/timeline
      </Alert>
    </Box>
  );
};

export default VistaLineasTemporales;
