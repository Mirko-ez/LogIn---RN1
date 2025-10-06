import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./screens/LoginScreen";
import WelcomeScreen from "./screens/bienvenidoScreen";

export type RootStackParamList = {
  Login: undefined;
  Welcome: { nombre: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Acceso" }} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ title: "Bienvenido" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
