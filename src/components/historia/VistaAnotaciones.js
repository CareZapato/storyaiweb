import React from 'react';
import { Typography, Box, Alert } from '@mui/material';

const VistaAnotaciones = ({ historia }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Anotaciones
      </Typography>
      <Alert severity="info">
        // TODO: Implementar vista de anotaciones
        <br />• Notas generales de la historia
        <br />• Anotaciones por capítulo/escena
        <br />• Categorización de notas
        <br />• Búsqueda en anotaciones
        <br />• Editor de texto enriquecido
      </Alert>
    </Box>
  );
};

export default VistaAnotaciones;
