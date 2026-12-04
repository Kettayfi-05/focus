
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import useTachesStore from '../store/useTachesStore';

export default function BadgeRestantes() {
  const taches = useTachesStore(
    (state) => state.taches
  );

  const restantes = taches.filter(
    (tache) => !tache.faite
  ).length;

  return (
    <View style={styles.badge}>
      <Text style={styles.texte}>
        {restantes} tâche(s) restante(s)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#DCEBFF',
    padding: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  texte: {
    color: '#1769AA',
    fontWeight: 'bold',
  },
});
