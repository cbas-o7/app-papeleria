import { View, Text, TouchableOpacity } from "react-native";
import { Link, Stack } from "expo-router";
import "../global.css";
import {AuthProvider, useAuth } from "../hooks/context/authContext";

function LayoutContent() {
const { userData } = useAuth();

  return (
    <View className="flex-1 bg-white">
      <Stack
        screenOptions={{
          headerTitle: "",
          headerLeft: () => (
            <Link asChild href="/">
              <TouchableOpacity className="">
                <Text className="text-blue-500 font-semibold mr-4">Home</Text>
              </TouchableOpacity>
            </Link>
          ),

          headerRight: () => {
            return (
              <>
                <Link asChild href="/productsScreen">
                  <TouchableOpacity className="">
                    <Text className="text-blue-500 font-semibold mr-4">
                      Productos
                    </Text>
                  </TouchableOpacity>
                </Link>
                {userData.isAuthenticated ? (
                  <>
                    <Link asChild href="/cartScreen">
                      <TouchableOpacity className="">
                        <Text className="text-blue-500 font-semibold mr-4">
                          Carrito
                        </Text>
                      </TouchableOpacity>
                    </Link>
                    <Link asChild href="/accountScreen">
                      <TouchableOpacity className="">
                        <Text className="text-blue-500 font-semibold mr-4">
                          Cuenta
                        </Text>
                      </TouchableOpacity>
                    </Link>
                  </>
                ) : (
                  <Link asChild href="/loginScreen">
                    <TouchableOpacity className="">
                      <Text className="text-blue-500 font-semibold mr-4">
                        Inicia Sesión
                      </Text>
                    </TouchableOpacity>
                  </Link>
                )}
              </>
            );
          },
        }}
      />
    </View>
  );
}

export default function Layout() {
  return (
    <AuthProvider>
      <LayoutContent />
    </AuthProvider>
  );
}
