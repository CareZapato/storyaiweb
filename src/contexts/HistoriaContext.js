import React, { createContext, useContext, useState } from 'react';

const HistoriaContext = createContext();

export const useHistoria = () => {
  const context = useContext(HistoriaContext);
  if (!context) {
    throw new Error('useHistoria debe usarse dentro de un HistoriaProvider');
  }
  return context;
};

export const HistoriaProvider = ({ children }) => {
  const [historiaActiva, setHistoriaActiva] = useState(null);
  const [historias, setHistorias] = useState([]);
  const [loading, setLoading] = useState(false);

  const seleccionarHistoria = (historia) => {
    setHistoriaActiva(historia);
    localStorage.setItem('storyai_historia_activa', JSON.stringify(historia));
  };

  const limpiarHistoriaActiva = () => {
    setHistoriaActiva(null);
    localStorage.removeItem('storyai_historia_activa');
  };

  const agregarHistoria = (nuevaHistoria) => {
    setHistorias(prev => [...prev, nuevaHistoria]);
  };

  const actualizarHistoria = (historiaActualizada) => {
    setHistorias(prev => 
      prev.map(h => h.id === historiaActualizada.id ? historiaActualizada : h)
    );
    
    if (historiaActiva && historiaActiva.id === historiaActualizada.id) {
      setHistoriaActiva(historiaActualizada);
      localStorage.setItem('storyai_historia_activa', JSON.stringify(historiaActualizada));
    }
  };

  const eliminarHistoria = (historiaId) => {
    setHistorias(prev => prev.filter(h => h.id !== historiaId));
    
    if (historiaActiva && historiaActiva.id === historiaId) {
      limpiarHistoriaActiva();
    }
  };

  const value = {
    historiaActiva,
    historias,
    loading,
    setLoading,
    setHistorias,
    seleccionarHistoria,
    limpiarHistoriaActiva,
    agregarHistoria,
    actualizarHistoria,
    eliminarHistoria
  };

  return (
    <HistoriaContext.Provider value={value}>
      {children}
    </HistoriaContext.Provider>
  );
};
