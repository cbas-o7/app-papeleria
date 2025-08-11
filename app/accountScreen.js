"use client";

import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { useOrders } from "../hooks/order/useOrder";
import {useAuth} from "../hooks/context/authContext";
import { router } from "expo-router";

const user = {
  name: "John Doe",
  email: "john.doe@example.com",
  address: "123 Main St, Anytown, AN 12345",
  avatar: "https://via.placeholder.com/100x100",
};

export default function OrdersScreen() {
  const [expandedOrder, setExpandedOrder] = useState(null);

  const { userData, logout } = useAuth();
  const userId = userData._id;

  const { orders, handleCancelOrder } = useOrders(userId);

  const toggleOrder = (orderId) => {
    console.log(userData)
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const handleDeleteOrder = (orderId) => {
    Alert.alert("Cancelar Orden", "Estas seguro de cancelar la orden?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          handleCancelOrder(orderId);
          // Handle order deletion here
          Alert.alert(
            "Orden Cancelada",
            "La orden ha sido cancelada exitosamente."
          );
        },
      },
    ]);
  };

  return (
    <ScrollView className="flex-1 bg-white px-4 py-5">
      <Text className="text-3xl font-bold mb-4">Tu cuenta</Text>

      {/* Account Information */}
      <View className="bg-white rounded-lg shadow-sm mb-4 p-4">
        <Text className="text-xl font-bold mb-4">Informacion</Text>
        <View className="flex-row items-center">
          <Image
            source={{ uri: user.avatar }}
            className="w-20 h-20 rounded-full mr-4"
            resizeMode="cover"
          />
          <View className="flex-1">
            <Text className="text-lg font-semibold text-gray-800">
              {userData.name}
            </Text>
            <Text className="text-gray-600 mb-1">{userData.email}</Text>
          </View>
          <TouchableOpacity
            className="bg-blue-500 px-4 py-2 rounded-lg"
            onPress={() => {
              logout();
              router.replace("/");
            }}
          >
            <Text className="text-white font-semibold">Cerrar Sesion</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text className="text-2xl font-bold mb-4">Tus Pedidos</Text>

      {/* Orders List */}
      {orders.map((order) => (
        <View key={order._id} className="bg-white rounded-lg shadow-sm mb-4">
          <TouchableOpacity
            className="p-4 border-b border-gray-100"
            onPress={() => toggleOrder(order._id)}
          >
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-lg font-semibold">
                  Order #{order._id}
                </Text>
                <Text className="text-gray-600">
                  {new Date(order.fechaCreacion).toLocaleString("es-MX")}
                </Text>
                <Text className="text-gray-600">
                  Status: <Text className="font-semibold">{order.estado}</Text>
                </Text>
              </View>
              <View className="flex-row items-center">
                {order.estado === "Por entregar" && (
                  <TouchableOpacity
                    className="bg-blue-500 px-3 py-1 rounded-lg mr-3"
                    onPress={() => handleDeleteOrder(order._id)}
                  >
                    <Text className="text-white text-sm font-semibold">
                      Delete
                    </Text>
                  </TouchableOpacity>
                )}

                <Text className="text-gray-400 text-xl">
                  {expandedOrder === order._id ? "▼" : "▶"}
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          {expandedOrder === order._id && (
            <View className="p-4">
              {order.products.map((product) => (
                <View
                  key={product.productId}
                  className="flex-row items-center py-2 border-b border-gray-100"
                >
                  <Image
                    source={{ uri: product.image }}
                    className="w-12 h-12 rounded-lg mr-3"
                    resizeMode="cover"
                  />
                  <View className="flex-1">
                    <Text className="font-semibold text-gray-800">
                      {product.name}
                    </Text>
                    <Text className="text-gray-600">
                      ${product.unitPrice.toFixed(2)} x {product.quantity}
                    </Text>
                  </View>
                  <Text className="font-semibold text-gray-800">
                    ${(product.unitPrice * product.quantity).toFixed(2)}
                  </Text>
                </View>
              ))}
              <View className="flex-row justify-between items-center pt-3 mt-3 border-t border-gray-200">
                <Text className="text-lg font-bold">Total:</Text>
                <Text className="text-lg font-bold">
                  ${order.total.toFixed(2)}
                </Text>
              </View>
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}
