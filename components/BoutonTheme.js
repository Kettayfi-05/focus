
import React, { useContext } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

import { ThemeContext } from '../context/ThemeContext';

export default function BoutonTheme() {
  const { theme, basculerTheme } = useContext(ThemeContext);

  return (
    <Pressable
      style={[
        styles.bouton,
        { backgroundColor: theme.couleurs.bouton },
      ]}
      onPress={basculerTheme}
    >
      <Text style={styles.texte}>
        {theme.modeSombre
          ? 'Mode clair ☀️'
          : 'Mode sombre 🌙'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bouton: {
    padding: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  texte: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
