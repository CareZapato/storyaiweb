// Utilidades para formateo y validaciones

export const formatearFecha = (fecha, incluirHora = false) => {
  if (!fecha) return 'Sin fecha';
  
  const opciones = {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  };
  
  if (incluirHora) {
    opciones.hour = '2-digit';
    opciones.minute = '2-digit';
  }
  
  return new Date(fecha).toLocaleDateString('es-ES', opciones);
};

export const formatearFechaRelativa = (fecha) => {
  if (!fecha) return 'Sin fecha';
  
  const ahora = new Date();
  const fechaObj = new Date(fecha);
  const diferencia = ahora - fechaObj;
  
  const minutos = Math.floor(diferencia / (1000 * 60));
  const horas = Math.floor(diferencia / (1000 * 60 * 60));
  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  
  if (minutos < 1) return 'Hace un momento';
  if (minutos < 60) return `Hace ${minutos} minuto${minutos > 1 ? 's' : ''}`;
  if (horas < 24) return `Hace ${horas} hora${horas > 1 ? 's' : ''}`;
  if (dias < 7) return `Hace ${dias} día${dias > 1 ? 's' : ''}`;
  
  return formatearFecha(fecha);
};

export const truncarTexto = (texto, longitud = 100) => {
  if (!texto) return '';
  if (texto.length <= longitud) return texto;
  return texto.substring(0, longitud) + '...';
};

export const limpiarTexto = (texto) => {
  if (!texto) return '';
  return texto.trim().replace(/\s+/g, ' ');
};

export const validarEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const generarId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const capitalizar = (texto) => {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
};

export const contarPalabras = (texto) => {
  if (!texto) return 0;
  return texto.trim().split(/\s+/).filter(palabra => palabra.length > 0).length;
};

export const getColorEstado = (estado) => {
  switch (estado?.toLowerCase()) {
    case 'borrador': return 'default';
    case 'en_progreso': return 'primary';
    case 'revision': return 'warning';
    case 'terminada': return 'success';
    default: return 'default';
  }
};
