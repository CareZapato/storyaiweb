import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Alert,
  CircularProgress,
  Chip,
  IconButton
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon
} from '@mui/icons-material';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useHistoria } from '../contexts/HistoriaContext';
import historiaService from '../services/historiaService';

const validationSchema = Yup.object({
  titulo: Yup.string()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(100, 'El título no puede exceder 100 caracteres')
    .required('Título es requerido'),
  genero: Yup.string()
    .max(50, 'El género no puede exceder 50 caracteres'),
  resumen: Yup.string()
    .max(1000, 'El resumen no puede exceder 1000 caracteres')
});

const DashboardHistorias = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    historias, 
    setHistorias, 
    loading, 
    setLoading, 
    seleccionarHistoria,
    agregarHistoria 
  } = useHistoria();
  
  const [openDialog, setOpenDialog] = useState(false);
  const [error, setError] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    cargarHistorias();
  }, [user]);

  const cargarHistorias = async () => {
    if (!user) return;

    setLoading(true);
    setError('');
    
    try {
      const historiasData = await historiaService.getHistoriasPorUsuario(user.id);
      setHistorias(historiasData);
    } catch (error) {
      setError('Error al cargar las historias');
      console.error('Error cargando historias:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCrearHistoria = async (values) => {
    setSubmitLoading(true);
    setError('');

    try {
      const nuevaHistoria = await historiaService.crearHistoria({
        ...values,
        usuarioId: user.id
      });
      
      agregarHistoria(nuevaHistoria);
      setOpenDialog(false);
    } catch (error) {
      setError('Error al crear la historia');
      console.error('Error creando historia:', error);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleVerHistoria = (historia) => {
    seleccionarHistoria(historia);
    navigate(`/historia/${historia.id}`);
  };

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
          🔄 Cargando historias...
        </Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Mis Historias
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
        >
          Nueva Historia
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {historias.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No tienes historias creadas
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Comienza creando tu primera historia
          </Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
          >
            Crear Primera Historia
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {historias.map((historia) => (
            <Grid item xs={12} sm={6} md={4} key={historia.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" gutterBottom noWrap>
                    {historia.titulo}
                  </Typography>
                  
                  {historia.genero && (
                    <Chip 
                      label={historia.genero} 
                      size="small" 
                      sx={{ mb: 1 }}
                    />
                  )}
                  
                  {historia.estado && (
                    <Chip 
                      label={historia.estado} 
                      size="small"
                      color={getEstadoColor(historia.estado)}
                      sx={{ mb: 1, ml: 1 }}
                    />
                  )}

                  <Typography 
                    variant="body2" 
                    color="text.secondary"
                    sx={{ 
                      mb: 2,
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                  >
                    {historia.resumen || 'Sin resumen'}
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    Creada: {formatearFecha(historia.fechaCreacion)}
                  </Typography>
                  <br />
                  <Typography variant="caption" color="text.secondary">
                    Modificada: {formatearFecha(historia.fechaModificacion)}
                  </Typography>
                </CardContent>

                <CardActions>
                  <Button
                    size="small"
                    startIcon={<ViewIcon />}
                    onClick={() => handleVerHistoria(historia)}
                  >
                    Ver
                  </Button>
                  <IconButton size="small">
                    <EditIcon />
                  </IconButton>
                  <IconButton size="small" color="error">
                    <DeleteIcon />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Dialog para crear nueva historia */}
      <Dialog 
        open={openDialog} 
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Crear Nueva Historia</DialogTitle>
        <Formik
          initialValues={{
            titulo: '',
            genero: '',
            resumen: ''
          }}
          validationSchema={validationSchema}
          onSubmit={handleCrearHistoria}
        >
          {({ errors, touched, values, handleChange, handleBlur }) => (
            <Form>
              <DialogContent>
                <Field
                  as={TextField}
                  name="titulo"
                  label="Título"
                  fullWidth
                  margin="normal"
                  variant="outlined"
                  value={values.titulo}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.titulo && Boolean(errors.titulo)}
                  helperText={touched.titulo && errors.titulo}
                  disabled={submitLoading}
                />

                <Field
                  as={TextField}
                  name="genero"
                  label="Género (opcional)"
                  fullWidth
                  margin="normal"
                  variant="outlined"
                  value={values.genero}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.genero && Boolean(errors.genero)}
                  helperText={touched.genero && errors.genero}
                  disabled={submitLoading}
                />

                <Field
                  as={TextField}
                  name="resumen"
                  label="Resumen (opcional)"
                  fullWidth
                  multiline
                  rows={4}
                  margin="normal"
                  variant="outlined"
                  value={values.resumen}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.resumen && Boolean(errors.resumen)}
                  helperText={touched.resumen && errors.resumen}
                  disabled={submitLoading}
                />
              </DialogContent>

              <DialogActions>
                <Button 
                  onClick={() => setOpenDialog(false)}
                  disabled={submitLoading}
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit" 
                  variant="contained"
                  disabled={submitLoading}
                  startIcon={submitLoading && <CircularProgress size={20} />}
                >
                  {submitLoading ? 'Creando...' : 'Crear Historia'}
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </Dialog>
    </Container>
  );
};

export default DashboardHistorias;
