import React, { useState, useContext } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { UserContext } from '../UserContext.js';
import styles from '../styles/style.js';


const PantallaInicio = ({navigation }) => {
  const [nombreInput, setNombreInput] = useState('');
  const { setNombre } = useContext(UserContext);

  const handlePress = () => {
    
    if (setNombre) {
      setNombre(nombreInput);
      navigation.navigate('OtraPantalla');
    } else {
      console.error("Error: setNombre no está disponible. Asegúrate de que el contexto está envuelto en el proveedor.");
    }
  };


  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.textoPI}>Ingresa tu nombre aqui para una mejor experiencia</Text>
      <View style={styles.viewInput}>
      <FontAwesome name="user" size={24} color="#000" style={styles.icon} />
      <TextInput
        value={nombreInput}
        onChangeText={setNombreInput}
        style={styles.input}
      />
      <Button title="Continuar" onPress={handlePress} />
    </View>
    </View>
    </View>
  );
};


export default PantallaInicio