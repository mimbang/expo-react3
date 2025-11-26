import * as ImagePicker from "expo-image-picker";
import { supabase } from "./supabase";

// Ouvre la galerie
export async function pickImage() {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: false,
    quality: 1,
  });

  if (result.canceled) return null;
  return result.assets[0].uri;
}

// Upload vers Supabase Storage
export async function uploadImage(uri) {
  try {
    const response = await fetch(uri);
    const blob = await response.blob();

    const fileName = `img-${Date.now()}.jpg`;

    const { data, error } = await supabase.storage
      .from("images")  // nom du bucket
      .upload(fileName, blob, {
        contentType: "image/jpeg",
        upsert: false,
      });

    if (error) {
      console.error("Upload error:", error);
      return null;
    }

    return data.path;
  } catch (e) {
    console.error("Upload failed:", e);
    return null;
  }
}

// Obtenir URL publique
export function getPublicUrl(path) {
  const { data } = supabase.storage.from("images").getPublicUrl(path);
  return data.publicUrl;
}
