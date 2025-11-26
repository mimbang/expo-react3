import Search from '@/components/Search';
import { db } from '@/firebase/config';
import { SimpleLineIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Image, KeyboardAvoidingView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './style';

const notFoundImg = require("@/assets/images/background/notfound.png")

const search = () => {
  const [searchText, setSearchText] = useState("");
const [foundFriends, setFoundFriends] = useState<{username: string, email: string}[]>([]);
const [isLoading, setIsLoading] = useState(false);
const [found, setFound] = useState(false);

const handleSearch = async () => {
  if(searchText.trim() === "") {
    Alert.alert("Veuillez entrer un utilisateur");
    return;
  }

  setIsLoading(true);

  try {
    console.log("debut de l'operation ........")
    const usersRef = collection(db, "Users"); // attention à la casse
    console.log("construction de la requete ....")
    const q = query(
      usersRef,
      where("username", ">=", searchText.trim()),
      where("username", "<=", searchText.trim() + '\uf8ff')
    );
    console.log("requte contruite",usersRef)

    console.log("lancement de la requete")
    console.log("EN attente de reponsee ..")
    console.log("EN attente de reponsee ....")
    console.log("EN attente de reponsee ........")
    console.log("EN attente de reponsee ..............")
    const querySnapshot = await getDocs(q);
    console.log("requte recu a1000%")
    console.log("resultat de la requte",querySnapshot)

    if(!querySnapshot.empty) {
      const friends = querySnapshot.docs.map(doc => doc.data() as {username: string, email: string});
      setFoundFriends(friends);
      setFound(true);
      console.log("on a trouve des reponse ")
      console.log("reponse trouve ?", found)
    } else {
      setFoundFriends([]);
      console.log("aucune reponse trouve")
      console.log("reponse ?",found)
      setFound(false);
    }

  } catch (error) {
    console.log("un erreur !")
    console.log("qu'estce qui c'est passe ")
    console.error("Erreur recherche :", error);
    Alert.alert("Erreur recherche :",JSON.stringify( error));
    setFound(false);
  } finally {
    setIsLoading(false);
    console.log("Terminer")
  }
};

  const router = useRouter();
  return (
    <KeyboardAvoidingView style={styles.container}>
      
      <View style={styles.searchContainer}>
     
        <TextInput placeholder="Rechercher..."autoCapitalize='none'keyboardType='default'
                  style={styles.inputsearch} value={searchText} onChangeText={setSearchText}
                  placeholderTextColor="#888" onSubmitEditing={handleSearch}/>
       
           <TouchableOpacity style={styles.Search}
                        onPress={(() => {router.push("/(tabs)/home")})}>
            <SimpleLineIcons name='magnifier' size={24} color={"#000"}/>
            </TouchableOpacity>
       </View>

      <View >
       {isLoading ? (
         <ActivityIndicator size="large" color="gray"style={styles.ActivityLogo} />
         
        ) : found ? (
         <FlatList
            data={foundFriends}
            keyExtractor={(item) => item.username}
             renderItem={({ item }) => <Search item={item} />}
          />
         ) : (
          <View style={styles.ImgContainer}>
            <Image source={notFoundImg} />
             <Text >Aucun utilisateur trouvé</Text>
          </View>
       )}
    </View>
    </KeyboardAvoidingView>
  )
}

export default search