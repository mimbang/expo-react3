import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


const defaultLogo = require("@/assets/images/Perso/LogoPersonne.png")
// Définition du type Props
type Props = {
  item: {
  username: string;              // Obligatoire
  email: string;                 // Obligatoire
  profilePic?: string;           // Optionnel (string ou undefined)
  // ou bien : profilePic: string | undefined;
};
}
const Search = ({item}:Props) => {
  console.log("Images trouve",item.profilePic)
  return (
    <View style={styles.container}>
      <TouchableOpacity>
        { item.profilePic !== undefined ?(
          <Image  
          source={defaultLogo}/>
        ):(
          <Image style={styles.ImgLogo}
          source={defaultLogo}/>
        )
        }  
      </TouchableOpacity>
        <View>
          <Text style={styles.UsernameText}>{item.username}</Text>
        <Text style={styles.username}>{item.email}</Text>
        </View>
    </View>
  )
}

export default Search

const styles = StyleSheet.create({
  container:{
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#343232ff",
    paddingVertical:-2,
    marginBottom:8,
      // justifyContent:"center",
      paddingHorizontal: 8,        // px-2 (≈8px)
        marginHorizontal: 8, 
    borderRadius:18,
    position:"relative",
  },
  ImgLogo:{
    width:10 *8,
    height:10*8,
    borderRadius:10*8,

    // borderRadius:"100%",

  },
  username:{
    fontSize:18,
    letterSpacing: 1,           // tracking-west
    textDecorationColor:"#FFF",
    color:"red",
    paddingHorizontal:29,


  },
  UsernameText:{ 
    // backgroundColor:"#fd0707ff",
    color:"#ffffffff",
    fontSize: 30, 
    lineHeight:36,
    marginLeft:20,
    // paddingVertical:20,
    paddingHorizontal:50,
    // padding:20,

    
  },
  containUserName:{
    paddingBottom:20 ,
    marginLeft:20,
    // paddingVertical:20,
    paddingHorizontal:50,
    padding:-20,


  },
})