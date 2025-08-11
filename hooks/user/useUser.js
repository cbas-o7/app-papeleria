import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getUser, signup } from "../../services/api/user.service.js";
import { Alert } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../context/authContext.js";

export default function useUserLogin(toggleForm) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    rol: "user",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();
  const { login } = useAuth();

  const handleInput = (name, value) => {
    setUser((prev) => ({ ...prev, [name]: value }));
    setErrorMessage("");
  };

  const handleLogin = async () => {
    try {
      const userData = await getUser(user);
      await login(userData);
      router.replace("/");
    } catch (error) {
      setErrorMessage("Error al iniciar sesión. Verifica tus credenciales.");
      console.error("Error al iniciar sesion: ", error);
    }
  };

  const handleSignUp = async () => {
    if (
      user.name.trim() === "" ||
      user.email.trim() === "" ||
      user.password.trim() === ""
    ) {
      setErrorMessage("Todos los campos son obligatorios.");
      Alert.alert("Error", errorMessage);
      return;
    }

    try {
      await signup(user);

      setUser((prev) => ({ ...prev, name: "", password: "" }));
      Alert.alert("Registro exitoso", "Ahora puedes iniciar sesión.");
      setErrorMessage("");
      toggleForm();
    } catch (error) {
      setErrorMessage(`${error}. Intenta de nuevo.`);
      Alert.alert("Error", errorMessage);
    }
  };

  return { user, handleInput, handleLogin, handleSignUp, errorMessage};
}

