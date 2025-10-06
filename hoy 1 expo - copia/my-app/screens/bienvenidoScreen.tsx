import React from "react";
import { View, Text } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../App";
import { styles } from "./styles/BienvenidoStyles";

type welcomeRouteProp = RouteProp<RootStackParamList, "Welcome">;

export default function WelcomeScreen() {
  const route = useRoute<welcomeRouteProp>();
  const { nombre } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.text}>¡Bienvenido, {nombre}!</Text>
      </View>
    </View>
  );
}
