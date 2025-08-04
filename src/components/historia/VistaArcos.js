import React from 'react';
import { Typography, Box, Alert } from '@mui/material';

const VistaArcos = ({ historia }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Arcos Argumentales
      </Typography>
      <Alert severity="info">
        // TODO: Implementar vista de arcos argumentales
        <br />• Lista de arcos argumentales
        <br />• Crear/editar/eliminar arcos
        <br />• Asignar escenas a arcos
        <br />• Visualización de progreso del arco
        <br />• Arcos principales y secundarios
      </Alert>
    </Box>
  );
};

export default VistaArcos;
