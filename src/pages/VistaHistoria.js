import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Tabs,
  Tab,
  Box,
  Paper,
  Alert,
  CircularProgress
} from '@mui/material';
import { useParams } from 'react-router-dom';
import { useHistoria } from '../contexts/HistoriaContext';
import historiaService from '../services/historiaService';

// Componentes de tabs (se crearán después)
import VistaCapitulos from '../components/historia/VistaCapitulos';
import VistaEscenas from '../components/historia/VistaEscenas';
import VistaPersonajes from '../components/historia/VistaPersonajes';
import VistaLocalizaciones from '../components/historia/VistaLocalizaciones';
import VistaArcos from '../components/historia/VistaArcos';
import VistaEventos from '../components/historia/VistaEventos';
import VistaAnotaciones from '../components/historia/VistaAnotaciones';
import VistaLineasTemporales from '../components/historia/VistaLineasTemporales';
import VistaResumen from '../components/historia/VistaResumen';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`historia-tabpanel-${index}`}
      aria-labelledby={`historia-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const VistaHistoria = () => {
  const { historiaId } = useParams();
  const { historiaActiva, seleccionarHistoria } = useHistoria();
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (historiaId && (!historiaActiva || historiaActiva.id !== parseInt(historiaId))) {
      cargarHistoria();
    }
  }, [historiaId, historiaActiva]);

  const cargarHistoria = async () => {
    setLoading(true);
    setError('');

    try {
      const historia = await historiaService.getHistoriaPorId(historiaId);
      seleccionarHistoria(historia);
    } catch (error) {
      setError('Error al cargar la historia');
      console.error('Error cargando historia:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  if (loading) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="80vh"
      >
        <CircularProgress />
        <Typography variant="h6" sx={{ ml: 2 }}>
          🔄 Cargando historia...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error">
          {error}
        </Alert>
      </Container>
    );
  }

  if (!historiaActiva) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="warning">
          No se encontró la historia
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {historiaActiva.titulo}
      </Typography>

      <Paper sx={{ width: '100%' }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="historia tabs"
        >
          <Tab label="Resumen" />
          <Tab label="Capítulos" />
          <Tab label="Escenas" />
          <Tab label="Personajes" />
          <Tab label="Localizaciones" />
          <Tab label="Arcos" />
          <Tab label="Eventos" />
          <Tab label="Líneas Temporales" />
          <Tab label="Anotaciones" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <VistaResumen historia={historiaActiva} />
        </TabPanel>
        <TabPanel value={tabValue} index={1}>
          <VistaCapitulos historia={historiaActiva} />
        </TabPanel>
        <TabPanel value={tabValue} index={2}>
          <VistaEscenas historia={historiaActiva} />
        </TabPanel>
        <TabPanel value={tabValue} index={3}>
          <VistaPersonajes historia={historiaActiva} />
        </TabPanel>
        <TabPanel value={tabValue} index={4}>
          <VistaLocalizaciones historia={historiaActiva} />
        </TabPanel>
        <TabPanel value={tabValue} index={5}>
          <VistaArcos historia={historiaActiva} />
        </TabPanel>
        <TabPanel value={tabValue} index={6}>
          <VistaEventos historia={historiaActiva} />
        </TabPanel>
        <TabPanel value={tabValue} index={7}>
          <VistaLineasTemporales historia={historiaActiva} />
        </TabPanel>
        <TabPanel value={tabValue} index={8}>
          <VistaAnotaciones historia={historiaActiva} />
        </TabPanel>
      </Paper>
    </Container>
  );
};

export default VistaHistoria;
