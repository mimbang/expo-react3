import { StyleSheet } from "react-native";





export const styles = StyleSheet.create({
    container:{
        backgroundColor:"#ffffffff",
        flex:8,
    },
    searchContainer:{
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        paddingHorizontal: 8,        // px-2 (≈8px)
        marginHorizontal: 8, 

    },ImgContainer:{
        alignItems:"center",
        justifyContent:"center",
        padding:30,
    },



    ContainerIcon:{
        flexDirection:"row-reverse",
        // position:"absolute",
        bottom:"10%",
        marginRight:"7%",
        paddingVertical:-15,

    },
    Search:{
        backgroundColor:"#00ff0dff",
        height:60,
        width:60,
        alignItems:"center",
        justifyContent:"center",
        borderRadius:60,
        marginRight:30,

    },
    inputsearch:{
    letterSpacing: 1,           // tracking-west
    backgroundColor: '#c2c2c2ff', // bg-gray-100
    borderRadius: 8,             // rounded-lg
    fontSize: 16,                // text-base
    paddingVertical: 10,          // py-2 (≈8px)
    paddingHorizontal: 8,        // px-2 (≈8px)
    marginHorizontal: 8,         // mx-2 (≈8px)
    width: '85%',                // w-["85%"]
    color: '#000',
    height:"70%",

    }, ActivityLogo:{
    width:"100%",
    height:"100%",
    // borderRadius:"100%",

  },

})