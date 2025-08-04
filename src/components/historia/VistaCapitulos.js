import React from 'react';
import { Typography, Box, Alert } from '@mui/material';

const VistaCapitulos = ({ historia }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Capítulos
      </Typography>
      <Alert severity="info">
        // TODO: Implementar vista de capítulos
        <br />• Lista de capítulos ordenados
        <br />• Crear/editar/eliminar capítulos
        <br />• Asignar escenas a capítulos
        <br />• Reordenar capítulos
      </Alert>
    </Box>
  );
};

export default VistaCapitulos;
