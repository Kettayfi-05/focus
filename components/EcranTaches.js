
import React, {
  useMemo,
  useCallback,
  useContext,
} from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import useTachesStore from '../store/useTachesStore';
import { ThemeContext } from '../context/ThemeContext';

import FormulaireTache from './FormulaireTache';
import TacheItem from './TacheItem';
import Minuteur from './Minuteur';
import BadgeRestantes from './BadgeRestantes';
import BoutonTheme from './BoutonTheme';

export default function EcranTaches() {
  // Récupération du thème avec useContext
  const { theme } = useContext(ThemeContext);
  const couleurs = theme.couleurs;

  // Récupération des données depuis Zustand
  const taches = useTachesStore(
    (state) => state.taches
  );

  const ajouterTache = useTachesStore(
    (state) => state.ajouterTache
  );

  const basculerTache = useTachesStore(
    (state) => state.basculerTache
  );

  const supprimerTache = useTachesStore(
    (state) => state.supprimerTache
  );

  // useMemo
  const restantes = useMemo(() => {
    return taches.filter(
      (tache) => !tache.faite
    ).length;
  }, [taches]);

  // useCallback
  const handleAjouter = useCallback((titre) => {
    ajouterTache(titre);
  }, [ajouterTache]);

  const handleBasculer = useCallback((id) => {
    basculerTache(id);
  }, [basculerTache]);

  const handleSupprimer = useCallback((id) => {
    supprimerTache(id);
  }, [supprimerTache]);

  const renderItem = useCallback(({ item }) => (
    <TacheItem
      tache={item}
      onBasculer={handleBasculer}
      onSupprimer={handleSupprimer}
    />
  ), [handleBasculer, handleSupprimer]);

  const keyExtractor = useCallback(
    (item) => item.id.toString(),
    []
  );

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: couleurs.background },
      ]}
    >
      <Text
        style={[
          styles.titre,
          { color: couleurs.texte },
        ]}
      >
        Focus : {restantes} à faire
      </Text>

      <BoutonTheme />

      <BadgeRestantes />

      <Minuteur />

      <FormulaireTache onAjouter={handleAjouter} />

      <FlatList
        data={taches}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={{ color: couleurs.texte }}>
            Aucune tâche pour le moment.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
});
