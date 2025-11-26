import { auth } from "@/firebase/config";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import React, { useLayoutEffect } from "react";
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const userAvatar = require('@/assets/images/background/mim.jpg')

export default function Home() {
  const router = useRouter();


  const handleLogout = () => {
    Alert.alert("Déconnexion", "Vous avez été déconnecté avec succès.");
    // Pour l’instant : simple navigation vers login
    // router.push("../(auth)/register");
    signOut(auth)
      .then(() => {
        router.push("/(auth)/login");
      })
      .catch((error) => {
        Alert.alert("Erreur", error.message);
      });


  };
  


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue dans Home 👋</Text>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Se déconnecter</Text>
        <MaterialIcons name="logout" size={50} color="black" style={{width:"auto"}}/>

      </TouchableOpacity>
    </View>
  );
}

// Petit style simple
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#7cf95aff",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#4B7BE5",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
