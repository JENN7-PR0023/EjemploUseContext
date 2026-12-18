import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import PantallaInicio from './Screens/PantallaInicio';
import OtraPantalla from './Screens/OtraPantalla';
import { UserProvider } from './UserContext';
import { ThemeProvider, ThemeContext } from './ThemeContext';
const Stack = createStackNavigator();

export default function App() {
  return (
    <UserProvider>
      <ThemeProvider> 
    <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PantallaInicio" component={PantallaInicio} />
      <Stack.Screen name="OtraPantalla" component={OtraPantalla} />
    </Stack.Navigator>
  </NavigationContainer>
  </ThemeProvider>
  </UserProvider>
  );
}
