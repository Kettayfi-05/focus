
import { create } from 'zustand';

const useTachesStore = create((set) => ({
  // Liste initiale des tâches
  taches: [
    {
      id: '1',
      titre: 'Relire le cours sur les hooks',
      faite: false,
    },
    {
      id: '2',
      titre: 'Terminer le TP3',
      faite: true,
    },
  ],

  // Ajouter une tâche
  ajouterTache: (titre) =>
    set((state) => ({
      taches: [
        {
          id: Date.now().toString(),
          titre,
          faite: false,
        },
        ...state.taches,
      ],
    })),

  // Terminer ou réactiver une tâche
  basculerTache: (id) =>
    set((state) => ({
      taches: state.taches.map((tache) =>
        tache.id === id
          ? { ...tache, faite: !tache.faite }
          : tache
      ),
    })),

  // Supprimer une tâche
  supprimerTache: (id) =>
    set((state) => ({
      taches: state.taches.filter(
        (tache) => tache.id !== id
      ),
    })),
}));

export default useTachesStore;
