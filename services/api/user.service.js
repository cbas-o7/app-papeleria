import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
const API_URL = `http://192.168.1.11:5000`;

export const signup = async (newUser) => {
  try {
    const response = await axios.post(`${API_URL}/signup`, newUser);
    console.log("Response:", response);
    console.log("Response from signup:", response);

    /* if (response.data.success) {
      const userData = response.data.data;
      await AsyncStorage.setItem("userData", JSON.stringify(userData));
    } */
  } catch (error) {
    console.log("Error al registrar el usuario:", error);
    throw new Error(error.response?.data?.message || "Error en la solicitud");
    
  }
};

export const getUser = async (user) => {
  try {
    const response = await axios.post(`${API_URL}/login`, user);
    if (response.data.success) {
      const userData = response.data.data;
      console.log("Response from login:", userData);
      await AsyncStorage.setItem("userData", JSON.stringify(userData));

      return userData;
    }
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error en la solicitud");
  }
};


