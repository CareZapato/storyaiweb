import React from 'react';
import { Typography, Box, Alert } from '@mui/material';

const VistaEventos = ({ historia }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Eventos
      </Typography>
      <Alert severity="info">
        // TODO: Implementar vista de eventos
        <br />• Lista de eventos importantes
        <br />• Crear/editar/eliminar eventos
        <br />• Fechas y ubicación de eventos
        <br />• Relación con escenas y personajes
        <br />• Cronología de eventos
      </Alert>
    </Box>
  );
};

export default VistaEventos;
