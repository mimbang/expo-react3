import { useNavigation } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './style';
// import { styles } from './style';

const backImage = require('@/assets/images/background/background_sign_in.jpg');


const Login = () => {
    const navigation = useNavigation();
    const [Email,setEmail] = useState("");
    const [Password,setPassword] = useState("");
    
  return (
    <ScrollView style={styles.container}>

     <View>
        <Image 
        source={backImage} style={styles.backgroundImage}/>
     </View>

     <View  >
        <Text style={styles.title}>Se Connecter</Text>
        <View style={styles.formContainer} >
            <TextInput style={styles.inputEmail}
             placeholder='entrer votre Email' value={Email} autoCapitalize='none'
                       keyboardType='email-address' textContentType='emailAddress'
                       onChangeText={setEmail}/>

            <TextInput style={styles.inputPassword}
            placeholder='entrer votre mot de passe' value={Password} autoCapitalize='none'
           textContentType='password' secureTextEntry={true}
                       onChangeText={setPassword}/>

             <View style={styles.actionsContainer}>
                <TouchableOpacity style={styles.loginButton} >
                   <Text style={styles.loginButtonText}>se connecter</Text>
                </TouchableOpacity>
            </View>     

            <View style={styles.registerContainer}>
                <Text style={styles.registerText}>nouveau ici ?</Text>
                <TouchableOpacity  >
                    <Text style={styles.registerLink}>Register</Text>
                </TouchableOpacity>
           
        </View>           
        </View> 
           
     </View>



    </ScrollView>
  )
}

export default Login;
