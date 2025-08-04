import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Chip
} from '@mui/material';
import {
  AccountCircle,
  Add as AddIcon,
  Home as HomeIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useHistoria } from '../contexts/HistoriaContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { historiaActiva, limpiarHistoriaActiva } = useHistoria();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    limpiarHistoriaActiva();
    navigate('/login');
    handleMenuClose();
  };

  const handleGoHome = () => {
    navigate('/dashboard');
  };

  const handleNewStory = () => {
    // TODO: Implementar modal de nueva historia
    console.log('Crear nueva historia');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          onClick={handleGoHome}
          sx={{ mr: 2 }}
        >
          <HomeIcon />
        </IconButton>
        
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          StoryAI
          {historiaActiva && (
            <Chip
              label={historiaActiva.titulo}
              variant="outlined"
              size="small"
              sx={{ ml: 2, color: 'white', borderColor: 'white' }}
            />
          )}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button
            color="inherit"
            startIcon={<AddIcon />}
            onClick={handleNewStory}
          >
            Nueva Historia
          </Button>

          <Typography variant="body2" sx={{ mr: 1 }}>
            {user?.nombre || user?.email}
          </Typography>

          <IconButton
            color="inherit"
            onClick={handleMenuOpen}
          >
            <AccountCircle />
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <MenuItem onClick={handleMenuClose}>
              Perfil
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              Cerrar Sesión
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
