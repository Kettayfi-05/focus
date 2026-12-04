
import React, { memo } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

function TacheItem({ tache, onBasculer, onSupprimer }) {
  return (
    <View style={styles.tache}>
      <Pressable
        style={styles.contenu}
        onPress={() => onBasculer(tache.id)}
      >
        <Text
          style={[
            styles.texte,
            tache.faite && styles.terminee,
          ]}
        >
          {tache.titre}
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onSupprimer(tache.id)}
      >
        <Text style={styles.supprimer}>
          Supprimer
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tache: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#EEEEEE',
    borderRadius: 8,
  },
  contenu: {
    flex: 1,
  },
  texte: {
    fontSize: 16,
  },
  terminee: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  supprimer: {
    color: 'red',
    marginLeft: 10,
  },
});

export default memo(TacheItem);
