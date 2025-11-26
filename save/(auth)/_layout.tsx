import React from 'react';
import { Slot } from 'expo-router';
import { SafeAreaView, StyleSheet } from 'react-native';

export default function AuthLayout() {
  return (
    <SafeAreaView style={styles.container}>
      <Slot />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
});

// Bonnes pratiques / actions recommandées
// Garde le layout (auth) minimal (uniquement <Slot />) à moins que tu veuilles des providers spécifiques à l’auth.
// Supprime ou archive les anciens fichiers doublons (login et Register) pour éviter les collisions de route et la confusion. Je recommande le renommage *_old si tu veux garder une sauvegarde.
// Si tu veux que les écrans auth soient accessibles depuis la pile racine automatiquement, ajoute (auth) au Stack dans _layout.tsx, par exemple :
// Si tu veux protéger les routes de l’app (redirection si non connecté), crée un _layout.tsx qui vérifie l’état d’auth et redirige vers (auth) quand nécessaire.
// Test rapide : lance l’app et navigue explicitement vers /(auth)/login pour vérifier que tout s’affiche comme attendu (aucun impact sur les autres écrans tant que tu ne changes pas la pile racine).
// Conclusion et proposition
// En l’état ton layout (auth) est sûr : il n’affecte rien tant que tu ne changes pas la pile racine ni n’ajoutes de side‑effects globaux dans ce layout.
// Veux‑tu que je :
// renomme (login -> app/login_old, Register -> app/Register_old) pour archive et éviter doublons, ou
// supprime directement ces anciens dossiers, ou
// laisse comme c’est et je t’explique comment naviguer vers /(auth)/login depuis un bouton ?
// Dis laquelle des trois options tu préfères et je l’exécute.

