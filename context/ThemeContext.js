
import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [modeSombre, setModeSombre] = useState(false);

  const basculerTheme = () => {
    setModeSombre((ancienMode) => !ancienMode);
  };

  const theme = {
    modeSombre,
    couleurs: modeSombre
      ? {
          background: '#121212',
          texte: '#FFFFFF',
          carte: '#252525',
          bouton: '#BB86FC',
          secondaire: '#BBBBBB',
        }
      : {
          background: '#FFFFFF',
          texte: '#1A1A1A',
          carte: '#EEEEEE',
          bouton: '#1769AA',
          secondaire: '#555555',
        },
  };

  return (
    <ThemeContext.Provider
      value={{ theme, basculerTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
