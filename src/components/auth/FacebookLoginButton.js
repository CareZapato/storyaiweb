import React from 'react';
import { Button, Box } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import authService from '../../services/authService';
import { useAuth } from '../../contexts/AuthContext';
import { OAUTH_CONFIG } from '../../utils/constants';

const FacebookLoginButton = () => {
  const { login } = useAuth();

  const handleFacebookLogin = () => {
    // Cargar el SDK de Facebook si no está cargado
    if (!window.FB) {
      loadFacebookSDK();
      return;
    }

    window.FB.login((response) => {
      if (response.authResponse) {
        handleFacebookSuccess(response.authResponse.accessToken);
      } else {
        console.error('Error en autenticación con Facebook');
      }
    }, { scope: 'email,public_profile' });
  };

  const handleFacebookSuccess = async (accessToken) => {
    try {
      const result = await authService.loginWithFacebook(accessToken);
      login(result.user, result.token);
    } catch (error) {
      console.error('Error en login con Facebook:', error);
    }
  };

  const loadFacebookSDK = () => {
    if (document.getElementById('facebook-jssdk')) {
      return;
    }

    const script = document.createElement('script');
    script.id = 'facebook-jssdk';
    script.src = 'https://connect.facebook.net/es_ES/sdk.js';
    script.onload = () => {
      window.FB.init({
        appId: OAUTH_CONFIG.FACEBOOK.APP_ID,
        cookie: true,
        xfbml: true,
        version: 'v18.0'
      });
    };
    document.head.appendChild(script);
  };

  React.useEffect(() => {
    loadFacebookSDK();
  }, []);

  return (
    <Box sx={{ width: '100%', mb: 2 }}>
      <Button
        fullWidth
        variant="contained"
        size="large"
        onClick={handleFacebookLogin}
        startIcon={<FacebookIcon />}
        sx={{
          backgroundColor: '#1877F2',
          color: 'white',
          textTransform: 'none',
          fontSize: '16px',
          py: 1.5,
          '&:hover': {
            backgroundColor: '#166FE5',
          },
        }}
      >
        Continuar con Facebook
      </Button>
    </Box>
  );
};

export default FacebookLoginButton;
