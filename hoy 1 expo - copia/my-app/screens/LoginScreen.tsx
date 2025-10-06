import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./styles/loginStyles";

type loginScreenProp = NativeStackNavigationProp<RootStackParamList, "Login">;

export default function LoginScreen() {
  const navigation = useNavigation<loginScreenProp>();
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); // 👈 Nuevo estado para el mensaje de error

  const handleLogin = async () => {
    // Reiniciar mensaje de error cada intento
    setError("");

    if (!usuario || !password) {
      setError("⚠️ Por favor, completa todos los campos.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, password }),
      });

      const data = await response.json();

      if (data.existe) {
        navigation.navigate("Welcome", { nombre: data.usuario.nombre });
      } else {
        setError("❌ Credenciales inválidas. Intenta nuevamente.");
      }
    } catch (error) {
      console.error(error);
      setError("❌ Error de conexión con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Inicio de Sesión</Text>

        {/* 🟥 Mensaje de error (solo se muestra si hay error) */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TextInput
          placeholder="Usuario"
          style={styles.input}
          value={usuario}
          onChangeText={setUsuario}
        />
        <TextInput
          placeholder="Contraseña"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <View style={styles.buttonContainer}>
          <Button
            title={loading ? "Conectando..." : "Ingresar"}
            onPress={handleLogin}
            disabled={loading}
            color="#007BFF"
          />
        </View>
      </View>
    </View>
  );
}
