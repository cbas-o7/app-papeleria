import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState({ isAuthenticated: false });

  const loadUser = async () => {
    try {
      const user = await AsyncStorage.getItem("userData");
      if (user) {
        setUserData({ ...JSON.parse(user), isAuthenticated: true });
      } else {
        setUserData({ isAuthenticated: false });
      }
    } catch (error) {
      console.log("Error cargando usuario:", error);
    }
  };

  const login = async (data) => {
    await AsyncStorage.setItem("userData", JSON.stringify(data));
    setUserData({ ...data, isAuthenticated: true });
  };

  const logout = async () => {
    await AsyncStorage.removeItem("userData");
    setUserData({ isAuthenticated: false });
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ userData, login, logout, reloadUser: loadUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);