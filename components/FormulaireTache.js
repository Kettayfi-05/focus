
import React, { useState } from 'react';
import {
  View,
  TextInput,
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

export default function FormulaireTache({ onAjouter }) {
  const [titre, setTitre] = useState('');

  const handleAjouter = () => {
    const texte = titre.trim();

    if (texte === '') return;

    onAjouter(texte);
    setTitre('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nouvelle tâche..."
        value={titre}
        onChangeText={setTitre}
      />

      <Pressable
        style={styles.bouton}
        onPress={handleAjouter}
      >
        <Text style={styles.boutonTexte}>Ajouter</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  bouton: {
    backgroundColor: '#1769AA',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  boutonTexte: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
