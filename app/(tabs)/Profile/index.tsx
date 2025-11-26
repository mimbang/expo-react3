import { useAuth } from '@/Context/AuthContext';
import { app, auth, db } from '@/firebase/config';
import { AntDesign, MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { collection, doc, getDocs, query, updateDoc, where } from 'firebase/firestore';
import { connectStorageEmulator, getStorage } from "firebase/storage";
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from './style';


const Profile = ()=> {
  const { user, setUser, setUserAvatar } = useAuth(); 
  const [username, setUsername] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [userImageUrl, setUserImageUrl] = useState<string | null>(null);
  const [isloading, setIsloading] = useState(false);

  const router = useRouter();

  // 🔹 Firebase Storage
  const storage = getStorage(app);
  connectStorageEmulator(storage, "10.0.2.2", 9199); // Version local pour emulator
  // const storage = getStorage(app); // Version production

  const usersRef = collection(db, "Users");

  // 🔹 Récupération des infos utilisateur
  async function fetchUserData() {
    if (!user?.email) return;

    const q = query(usersRef, where("email", "==", user.email));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.log("Aucun utilisateur trouvé pour :", user.email);
      return;
    }

    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      setUsername(data.username || "");
      setUserEmail(data.email || "");
      setUserImageUrl(data.profilePicture || null);
    });
  }

  useEffect(() => {
    fetchUserData();
  }, [user]);

  // 🔹 Choix image
  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Permission to access the media library is required.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
       mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setUserImageUrl(result.assets[0].uri);
    }
  };
  




  // 🔹 Upload image vers Cloudinary (version robuste pour RN)
  // - Convertit l'URI locale en Blob
  // - Envoie un FormData correctement formé
  // - Logge la réponse complète de Cloudinary pour faciliter le debug
  // - Met à jour Firestore seulement si l'upload a réussi
 const uploadImage = async () => {
  if (!image) {
    console.log("uploadImage: pas d'image sélectionnée");
    Alert.alert("Erreur", "Aucune image sélectionnée.");
    return;
  }

  const CLOUDINARY_CLOUD_NAME = "dj0madyxm";
  const UPLOAD_PRESET = "expo-preset";
  const cloudinaryUrl = "https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload";
  try {
    setIsloading(true);
    console.log("uploadImage: démarrage", { image });

    const filename = image.substring(image.lastIndexOf('/') + 1) || 'image.jpg';

    // ⚠ Version recommandée pour React Native / Expo : objet fichier, pas blob
    const file = {
      uri: image,
      type: 'image/jpeg', // tu peux affiner si tu veux
      name: filename,
    } as any;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);

    console.log('uploadImage: envoi vers Cloudinary', { cloudinaryUrl, filename, preset: UPLOAD_PRESET });

    const response = await fetch(cloudinaryUrl, {
      method: 'POST',
      body: formData,
      // ne PAS mettre de Content-Type ici : fetch le gère pour le multipart
    });

    let data: any;
    try {
      data = await response.json();
    } catch (e) {
      const text = await response.text();
      console.error('uploadImage: Cloudinary non-JSON', text);
      throw new Error('Cloudinary: réponse invalide: ' + text);
    }

    console.log('uploadImage: Cloudinary response', response.status, data);

    if (!response.ok || data.error) {
      const errMsg = data.error?.message || JSON.stringify(data);
      throw new Error('Cloudinary upload failed: ' + errMsg);
    }

    const downloadURL = data.secure_url;
    if (!downloadURL) {
      throw new Error('Cloudinary: secure_url manquante: ' + JSON.stringify(data));
    }

    console.log('uploadImage: URL obtenue', downloadURL);

    // 🔹 Mise à jour Firestore
    const q = query(usersRef, where('email', '==', user?.email));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.warn('uploadImage: aucun utilisateur Firestore trouvé pour', user?.email);
    } else {
      const updates = querySnapshot.docs.map(async (docSnap) => {
        console.log('uploadImage: mise à jour doc', docSnap.id);
        await updateDoc(doc(db, 'Users', docSnap.id), { profilePicture: downloadURL });
      });
      await Promise.all(updates);
      setUserImageUrl(downloadURL);
      setUserAvatar(downloadURL);
    }

    Alert.alert('Succès', 'Image téléversée avec succès !');
    console.log('uploadImage: opération terminée');
  } catch (err: any) {
    console.error('uploadImage: erreur', err);
    Alert.alert('Erreur', "Échec du téléversement de l'image : " + (err?.message || String(err)));
  } finally {
    setIsloading(false);
  }
};
  // Upload image dans cloudinary pour le mode gratuit
 


  // 🔹 Déconnexion
  const Deconnexion = () => {
    Alert.alert("Déconnexion", "Vous avez été déconnecté avec succès.");
    setUser(null);

    signOut(auth)
      .then(() => router.push("/(auth)/login"))
      .catch((error) => Alert.alert("Erreur", error.message));
  };

console.log("loading",isloading)
  return (
    <ScrollView>
    <View style={{ padding: 20 }}>
      <View>
        <Text>
          Bienvenue, <Text>{username}</Text>
        </Text>
      </View>

      {/* // 🔹 Changer photo de profil */}
     <View style={styles.header}>   


     {/* // 📷 Changer photo */}
      <TouchableOpacity style={styles.IconContainer} onPress={pickImage}>
        {
        userImageUrl  ? (
          <Image
          source={{ uri: userImageUrl }}
          style={styles.ProfileImg}
          />
        ) : 
        isloading ? 
        (
          <ActivityIndicator 
          size="large" color="#121111ff" />
        ) 
        : 
        (
          <AntDesign name="camera" size={50} color="green" />
        )
      }
        <Text style={styles.ButtonText}>Photo de Profil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={uploadImage}>
        <Text style={styles.ButtonText}> Changer la Photo de Profil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: '#028b15ff' }]} onPress={(() =>{Alert.alert("bouton clique ")})}>
        <Text style={styles.ButtonText}>Debug réseau</Text>
      </TouchableOpacity>

      </View>
      {/* 🔹 Infos utilisateur */}
      {/* <View style={styles.Descriptioncontainer}>
        <Text style={styles.INfoText}>Username: {username}</Text>
        <Text style={styles.INfoText}>Email: {userEmail}</Text>
        <View>
          <Text >
            <AntDesign name="info-circle" size={24} color="black" />
            BIO
          </Text>
          <Text>
            voici la bio
          </Text>
          <View>
            <View style={styles.IconContainer}>
            <MaterialIcons name="alternate-email" size={24} color="black" />
            <Text style={styles.INfoText}> {userEmail}</Text>
            </View>

          </View>
        </View>
        
      </View> */}



{/* 🔹 Section Infos */}
<View style={styles.section}>
  <Text style={styles.sectionLabel}>Information</Text>

  <View style={styles.row}>
    <AntDesign name="user" size={22} color="#555" />
    <Text style={styles.infoText}>{username}</Text>
  </View>

  <View style={styles.row}>
    <MaterialIcons name="alternate-email" size={22} color="#555" />
    <Text style={styles.infoText}>{userEmail}</Text>
  </View>
</View>

{/* 🔹 Bio */}
<View style={styles.section}>
  <Text style={styles.sectionLabel}>Bio</Text>

  <View style={styles.row}>
    <AntDesign name="info" size={22} color="#555" />
    <Text style={styles.infoText}>Voici la bio</Text>
  </View>
</View>


      {/* 🔹 Déconnexion */}
      <TouchableOpacity style={[styles.button,{backgroundColor:"rgba(255, 4, 4, 1)"}]} onPress={Deconnexion}>
        <Text style={styles.ButtonText}>Se déconnecter</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={(() => {router.push("/(tabs)/home/search")})}>
        <Text>cici</Text>
      </TouchableOpacity>
    </View>
    </ScrollView>
  );
};

export default Profile;
