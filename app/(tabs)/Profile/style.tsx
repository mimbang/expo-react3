import { Dimensions, StyleSheet } from 'react-native';

const { height } = Dimensions.get("window");



const styles = StyleSheet.create({
    button:{ 
       backgroundColor: '#7aa3f6ff',
  paddingTop: 8,
  paddingBottom: 8,
  borderRadius: 6,
  marginTop: 40,
  marginLeft: 40,
  marginRight: 40,
  marginBottom: 12,
},
ButtonText:{
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
},
IconContainer:{
    flexDirection:"column",
    alignItems:"center",
    justifyContent:"center",
    // backgroundImage:require("@/assets/images/Perso/jonathan.png")

},
Icon:{
    height:"100%" 
},
ProfileImg:{
    width:height * 0.35,
    height:height * 0.35,
    borderRadius:height * 0.35

},
InfoCOntainer:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    padding:10,
    paddingHorizontal:10,

},
INfoText:{
    fontSize:20,
    fontWeight:"bold",
    lineHeight:36,
    textAlign: "center",
    letterSpacing: 2, paddingVertical:8,

},
InfoLog:{
    width:"100%",
    color:"rgba(43, 255, 53, 1)",
},
Descriptioncontainer:{
    backgroundColor: "#ffff",
    justifyContent:"center",
    alignItems:"center",
},
  /* PHOTO + NOM COMME WHATSAPP */
  header: {
    alignItems: "center",
    paddingVertical: 30,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 80,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#ddd",
  },

  username: {
    fontSize: 24,
    fontWeight: "600",
    color: "#222",
  },

  /* SECTIONS */
  section: {
    marginTop: 25,
    paddingHorizontal: 20,
  },

  sectionLabel: {
    fontSize: 14,
    color: "#0a84ff",
    fontWeight: "600",
    marginBottom: 10,
    textTransform: "uppercase",
  },

  /* LIGNES ICONES + TEXTE */
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 1,
  },

  infoText: {
    marginLeft: 12,
    fontSize: 16,
    color: "#333",
  },
});

    




export default styles
