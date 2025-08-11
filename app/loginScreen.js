"use client";

import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import useUserLogin from "../hooks/user/useUser";

export default function LoginScreen({ navigation }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  const { user, handleInput, handleLogin, handleSignUp, errorMessage } =
    useUserLogin(toggleForm);

  return (
    <View className="flex-1 bg-white justify-center items-center px-6">
      <Text className="text-4xl font-bold text-gray-800 mb-8">Login</Text>

      <View className="w-full max-w-sm">
        {!isLogin && (
          <TextInput
            className="border border-gray-300 rounded-lg p-4 mb-4 text-base"
            placeholder="Nombre"
            placeholderTextColor="#9ca3af"
            keyboardType="default"
            autoCapitalize="none"
            value={user.name}
            onChangeText={(text) => handleInput("name", text)}
          />
        )}

        <TextInput
            className="border border-gray-300 rounded-lg p-4 mb-4 text-base"
            placeholder="Email"
            placeholderTextColor="#9ca3af"
            keyboardType="email-address"
            autoCapitalize="none"
            value={user.email}
            onChangeText={(text) => handleInput("email", text)}
          />

        <TextInput
          className="border border-gray-300 rounded-lg p-4 mb-6 text-base"
          placeholder="Contraseña"
          placeholderTextColor="#9ca3af"
          secureTextEntry
          value={user.password}
          onChangeText={(text) => handleInput("password", text)}
        />
        <TouchableOpacity
          className="bg-blue-500 py-4 rounded-lg mb-4"
          onPress={isLogin?handleLogin:handleSignUp}
        >
          <Text className="text-white font-semibold text-center text-lg py-2">
            {isLogin? "Login" : "Registrate"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleForm}>
          <Text className="text-blue-500 text-center text-base">
            {isLogin?"No tienes cuenta? Registrate":"Ya tienes cuenta? Inicia sesión"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
