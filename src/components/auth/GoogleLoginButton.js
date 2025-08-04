import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { Button, Box, Typography } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import authService from '../../services/authService';
import { useAuth } from '../../contexts/AuthContext';

const GoogleLoginButton = () => {
  const { login } = useAuth();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const result = await authService.loginWithGoogle(credentialResponse.credential);
      login(result.user, result.token);
    } catch (error) {
      console.error('Error en login con Google:', error);
    }
  };

  const handleGoogleError = () => {
    console.error('Error en autenticación con Google');
  };

  return (
    <Box sx={{ width: '100%', mb: 2 }}>
      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
        useOneTap={false}
        theme="outline"
        size="large"
        width="100%"
        logo_alignment="left"
        text="signin_with"
      />
    </Box>
  );
};

export default GoogleLoginButton;
