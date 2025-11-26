import React, { useState } from 'react';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './style';
// import { styles } from './style';

export default function Register() {
  const backImage = require("@/assets/images/background/background_sign_in.jpg")

  const [Email,setEmail] = useState("");
  const [Password,setPassword] = useState("");
  const [ConfirmPassword,setConfirmPassword] = useState("");


  return (
    <ScrollView style={styles.container}>

     <View>
        <Image 
        source={backImage} style={styles.backgroundImage}/>
     </View>
 
     <View  >
        <Text style={styles.title}>S'Inscrire </Text>
        <View style={styles.formContainer} >
            <TextInput style={styles.inputEmail}
             placeholder='entrer votre Email' value={Email} autoCapitalize='none'
                       keyboardType='email-address' textContentType='emailAddress'
                       onChangeText={setEmail}/>

            <TextInput style={styles.inputPassword}
            placeholder='entrer votre mot de passe' value={Password} autoCapitalize='none'
           textContentType='password' secureTextEntry={true}
                       onChangeText={setPassword}/> 

            <TextInput style={styles.inputPassword}
            placeholder='confirmer votre mot de passe' value={Password} autoCapitalize='none'
           textContentType='password' secureTextEntry={true}
                       onChangeText={setConfirmPassword}/>

             <View style={styles.actionsContainer}>
                <TouchableOpacity style={styles.loginButton} >
                   <Text style={styles.loginButtonText}>S'Inscrire</Text>
                </TouchableOpacity>
            </View>     

            <View style={styles.registerContainer}>
                <Text style={styles.registerText}>Avez-vous deja un compte ?</Text>
                <TouchableOpacity >
                    <Text style={styles.registerLink}>Log-In</Text>
                </TouchableOpacity>
           
        </View>           
        </View> 
           
     </View>



    </ScrollView>
  )
}
