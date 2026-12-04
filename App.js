
import React from 'react';
import EcranTaches from './components/EcranTaches';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <EcranTaches />
    </ThemeProvider>
  );
}
