import React, { useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { ThemeProvider, ThemeContext } from '../ThemeContext';
import styles from '../styles/style.js';
import { UserContext } from '../UserContext.js';

  

const OtraPantalla = () => {
const { darkMode, toggleTheme } = useContext(ThemeContext);
  const { nombre } = useContext(UserContext);
  return (
    <View style={[styles.container, darkMode ? styles.darkBackground : styles.lightBackground]}>
    <Text style={[styles.text, darkMode ? styles.lightText : styles.darkText]}>
      ¡Hola, {nombre}!
    </Text>
    <Text style={[styles.text, darkMode ? styles.lightText : styles.darkText]}>
      {darkMode ? '🌙 Modo Oscuro' : '☀️ Modo Claro'}
    </Text>
    <Button title="Cambiar Tema" onPress={toggleTheme} />
  </View>
  );
};

export default OtraPantalla