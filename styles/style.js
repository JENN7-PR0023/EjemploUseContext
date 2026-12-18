import {StyleSheet} from 'react-native';


const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lightBackground: {
    backgroundColor: '#ffffff',
  },
  darkBackground: {
    backgroundColor: '#121212',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  lightText: {
    color: '#ffffff',
  },
  darkText: {
    color: '#000000',
  },


  textoPI:{
      color:'#fff', 
      textAlign:'center',
      fontSize:20,
      textShadowColor: '#fff', 
      textShadowOffset: { width: 5, height: 5 },
      textShadowRadius: 15,
  },

  viewInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 18,
    marginBottom: 18,
    marginTop:30,
     width: 300
  },

  icon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 20,
   
  },

  card: {
    justifyContent: 'center',
    backgroundColor: '#000',
    borderRadius: 30,
    padding: 40,
    alignItems: 'center',
    width: 320,
    height: 500,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },

  
});

export default styles;