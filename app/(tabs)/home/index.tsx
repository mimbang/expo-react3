import { SimpleLineIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Image, TouchableOpacity, View } from 'react-native';
import { styles } from './style';
const img = require('@/assets/images/background/mim.jpg')

const home = () => {
    const router =  useRouter();
    const [isloading ,setIsloading] = useState(true);


    
  return (
    <>
     {isloading ?(
        <View>
            <ActivityIndicator size={"large"} color={"#00ff2aff"}/>
       </View>
    ): (
        // <FlatList/>
        <View>
            <Image source={img}/>
        </View>

    )}
    <View>
        <View style={styles.ContainerIcon}>
            <TouchableOpacity style={styles.Search} 
                            onPress={(()=>{router.push("/(tabs)/home/search")})} >
                <SimpleLineIcons name="magnifier" size={30} color={"#ffff"}/>
            </TouchableOpacity>
        </View>
    </View>
    </>
  )
}

export default home