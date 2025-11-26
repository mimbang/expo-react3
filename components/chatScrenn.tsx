import { styles } from "@/app/(auth)/style";
import { supabase } from "@/supabase"; // client Supabase correctement initialisé
import * as ImagePicker from "expo-image-picker"; // Expo Image Picker
import React, { useEffect, useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";

export default function UploadDemo() {
  // --- State pour stocker l'URL publique de l'image ---
  const [url, setUrl] = useState<null | string>(null);

  // --- Logs initiaux pour vérifier que le composant est rendu ---
  useEffect(() => {
    console.log("UploadDemo rendu");
  }, []);

  // --- Picker d'image depuis la galerie ---
  const pickImage = async (): Promise<string | null> => {
    try {
      console.log("Demande de permission pour la galerie...");
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert("Permission refusée", "Autorise l'accès à la galerie pour uploader une image.");
        console.log("Permission refusée");
        return null;
      }
      console.log("Permission accordée");

      // Ouvre la galerie
      console.log("Ouverture de la galerie...");
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 1,
      });

      if (result.canceled) {
        console.log("Pick annulé par l'utilisateur");
        return null;
      }

      const uri = result.assets[0].uri;
      console.log("Image pickée :", uri);
      return uri;
    } catch (error) {
      console.log("Erreur pickImage:", error);
      return null;
    }
  };

  // --- Handler complet pour picker, uploader et afficher l'image ---
  const handleUpload = async () => {
    console.log("handleUpload déclenché");

    // 1️⃣ Picker l'image
    const uri = await pickImage();
    if (!uri) {
      console.log("Aucune image sélectionnée");
      return;
    }

    try {
      // 2️⃣ Convertir l'image locale en Uint8Array via fetch
      console.log("Récupération de l'image via fetch...");
      const response = await fetch(uri);
      
      const arrayBuffer = await response.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      console.log("Taille du fichier en bytes :", bytes.length);

      // 3️⃣ Déterminer le nom de fichier et le type
      const extension = uri.split(".").pop()?.toLowerCase() ?? "jpg";
      const contentType =
        extension === "png" ? "image/png" :
        extension === "webp" ? "image/webp" :
        "image/jpeg";
      const fileName = `img-${Date.now()}.${extension}`;
      console.log("Nom du fichier :", fileName, "Type :", contentType);

      // 4️⃣ Upload vers Supabase Storage
      console.log("Upload vers Supabase Storage...");
      const { data, error } = await supabase.storage
        .from("images") // Nom du bucket
        .upload(fileName, bytes, { contentType, upsert: false });

      if (error) {
        console.log("Upload failed:", error);
        Alert.alert("Erreur d'upload", JSON.stringify(error));
        return(<View style={styles.container}>
            <Text style={styles.title}>errreur de l'upload tout le reste a marcher</Text>
        </View>);
      }
      console.log("Upload réussi :", data);

      // 5️⃣ Récupérer l'URL publique (assurez-vous que le bucket est public)
      const { data: urlData } = supabase.storage.from("images").getPublicUrl(fileName);
      console.log("URL publique :", urlData.publicUrl);

      // 6️⃣ Mettre à jour l'état pour afficher l'image
      setUrl(urlData.publicUrl);

    } catch (e) {
      console.log("Upload failed (catch) :", e);
      Alert.alert("Erreur", "Impossible d'uploader l'image. Vérifie la console.");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Bouton pour choisir et uploader */}
      <TouchableOpacity onPress={handleUpload} style={styles.loginButton}>
        <Text style={{ color: "white", fontWeight: "bold" }}>Choisir et uploader</Text>
      </TouchableOpacity>

      {/* Affichage de l'image si elle existe */}
      {url && (
        <View style={{ marginTop: 20, alignItems: "center" }}>
          <Text>Image uploadée :</Text>
          <Image
            source={{ uri: url }}
            style={{ width: 200, height: 200, borderRadius: 10, marginTop: 10 }}
          />
        </View>
      )}
    </View>
  );
}
