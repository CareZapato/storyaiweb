import React from 'react';
import { Typography, Box, Alert } from '@mui/material';

const VistaPersonajes = ({ historia }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Personajes
      </Typography>
      <Alert severity="info">
        // TODO: Implementar vista de personajes
        <br />• Lista de personajes (principales, secundarios, etc.)
        <br />• Crear/editar/eliminar personajes
        <br />• Fichas de personaje con descripción, características
        <br />• Relaciones entre personajes
        <br />• Apariciones en escenas
      </Alert>
    </Box>
  );
};

export default VistaPersonajes;
