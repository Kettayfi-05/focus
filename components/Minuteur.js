
import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Minuteur() {
  const [secondes, setSecondes] = useState(0);
  const [actif, setActif] = useState(false);

  useEffect(() => {
    if (!actif) return;

    const timer = setInterval(() => {
      setSecondes(s => s + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [actif]);

  const minutes = Math.floor(secondes / 60);
  const reste = secondes % 60;

  const reinitialiser = () => {
    setActif(false);
    setSecondes(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.temps}>
        {String(minutes).padStart(2, '0')}:
        {String(reste).padStart(2, '0')}
      </Text>

      <View style={styles.boutons}>
        <Button
          title={actif ? 'Pause' : 'Démarrer'}
          onPress={() => setActif(a => !a)}
        />

        <Button
          title="Réinitialiser"
          onPress={reinitialiser}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  temps: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  boutons: {
    flexDirection: 'row',
    gap: 10,
  },
});
