"use client";

import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from "react-native";
import useCart from "../hooks/cart/useCart";
import { getPendingOrdersByUserId } from "../services/api/order.service";
import { useAuth } from "../hooks/context/authContext";

export default function CartScreen({ navigation }) {
  /* const [cartItems, setCartItems] = useState(initialCartItems) */
  const [shippingOption, setShippingOption] = useState("pickup");
  const [pendingOrders, setPendingOrders] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    zipCode: "",
    phone: "",
  });

  const { userData } = useAuth();
  const userId = userData._id;

  const { cartItems, updateQuantity, addOrder } = useCart(userId);

  useEffect(() => {
    const fetchPendingOrders = async () => {
      const result = await getPendingOrdersByUserId(userId);
      if (result.length > 0) {
        setPendingOrders(true);
      } else {
        setPendingOrders(false);
      }
    };
    fetchPendingOrders();
  }, []);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const shippingCost = shippingOption === "delivery" ? 5.99 : 0;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shippingCost + tax;

  const handleAddressChange = (field, value) => {
    setShippingAddress((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateAddress = () => {
    if (shippingOption === "pickup") return true;

    const { fullName, address, city, zipCode, phone } = shippingAddress;
    return (
      fullName.trim() &&
      address.trim() &&
      city.trim() &&
      zipCode.trim() &&
      phone.trim()
    );
  };

  const handleCheckout = async (paymentMethod) => {
    if (!validateAddress() && shippingOption === "delivery") {
      Alert.alert(
        "Informacion incompleta",
        shippingOption === "delivery"
          ? "Porfavor complete todos los campos de la dirección."
          : "Porfavor complete su información."
      );
      return;
    }

    if (cartItems.length === 0) {
      Alert.alert("Carrito vacío", `Agrega productos antes de hacer checkout`);

      return;
    }

    try {
      // Verificamos si el usuario tiene órdenes pendientes
      if (pendingOrders == true) {
        Alert.alert(
          "Pedido pendiente",
          `Tienes un pedido 'Por entregar'. Recógelo o cancélalo antes de hacer otra compra.`
        );

        return;
      }

      Alert.alert(
        "Confirmar compra",
        `Total: $${total.toFixed(2)}\n\nEsta entrega solo se hacen en sucursal.`,
        [
          { text: "Cancelar", style: "Cancel" },
          {
            text: "Aceptar",
            onPress: () => {
              confirmOrder(paymentMethod);
            },
          },
        ]
      );
      return
      
    } catch (error) {
      //console.error("Error en el checkout:", error);
    }
  };

  const confirmOrder = async (paymentMethod) => {
    try {
      const orderData = {
        userId,
        products: cartItems.map((item) => ({
          productId: item.productId,
          name: item.name,
          image: item.image,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
        subtotal,
        tax,
        total,
        paymentMethod, // "paypal" o "efectivo"
        shippingOption, // "delivery" o "pickup"
        shippingAddress: shippingAddress,
      };
      console.log("Order Data:", orderData);

      await addOrder(orderData);
    } catch (error) {
      //console.error("Error en el checkout:", error);
      Alert.alert("Error", `No se pudo procesar la compra. ${error.message}`);
    }
  };

  const handleCreditCardPayment = () => {
    if (!validateAddress()) {
      Alert.alert(
        "Missing Information",
        shippingOption === "delivery"
          ? "Please fill in all shipping address fields."
          : "Please complete your information."
      );
      return;
    }

    Alert.alert(
      "Credit Card Payment",
      `Total: $${total.toFixed(2)}\n\nThis is a demo. In a real app, you would integrate with a payment processor.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Pay Now",
          onPress: () => {
            Alert.alert(
              "Payment Successful!",
              `Order Number: #CC${Date.now()}\nPayment Method: Credit Card\nAmount Paid: $${total.toFixed(2)}\n\n${
                shippingOption === "delivery"
                  ? "Your order will be delivered within 3-5 business days."
                  : "Your order will be ready for pickup within 2-3 hours."
              }`,
              [
                {
                  text: "OK",
                  onPress: () => {
                    setCartItems([]);
                    navigation.navigate("Home");
                  },
                },
              ]
            );
          },
        },
      ]
    );
  };

  if (cartItems.length === 0) {
    return (
      <View className="flex-1 bg-white justify-center items-center px-4">
        <Text className="text-2xl font-bold mb-4">Your cart is empty</Text>
        <Text className="text-gray-500 mb-4 text-center">
          Add some products to your cart to continue shopping.
        </Text>
        <TouchableOpacity
          className="bg-blue-500 px-6 py-3 rounded-lg"
          onPress={() => navigation.navigate("Products")}
        >
          <Text className="text-white font-semibold">Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white px-4 py-5">
      <Text className="text-3xl font-bold mb-4">Carrito de Compra</Text>

      {/* Cart Items */}
      <View className="bg-white rounded-lg shadow-sm mb-4 p-4">
        {cartItems.map((item) => (
          <View
            key={item._id}
            className="flex-row items-center py-3 border-b border-gray-100"
          >
            <Image
              source={{ uri: item.image }}
              className="w-16 h-16 rounded-lg mr-4"
              resizeMode="cover"
            />
            <View className="flex-1">
              <Text className="text-lg font-semibold text-gray-800">
                {item.name}
              </Text>
              <Text className="text-gray-600">
                ${item.unitPrice.toFixed(2)}
              </Text>
            </View>
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => updateQuantity(item.productId, -1)}
                className="bg-gray-200 w-8 h-8 rounded-full items-center justify-center"
              >
                <Text className="text-gray-800 font-bold">-</Text>
              </TouchableOpacity>
              <Text className="mx-4 text-lg">{item.quantity}</Text>
              <TouchableOpacity
                onPress={() => updateQuantity(item.productId, 1)}
                className="bg-gray-200 w-8 h-8 rounded-full items-center justify-center"
              >
                <Text className="text-gray-800 font-bold">+</Text>
              </TouchableOpacity>
            </View>
            <Text className="ml-4 text-lg font-semibold">
              ${(item.unitPrice * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}
      </View>

      {/* Shipping Options */}
      <View className="bg-white rounded-lg shadow-sm mb-4 p-4">
        <Text className="text-xl font-bold mb-4">Opciones De Compra</Text>
        <TouchableOpacity
          className={`p-4 rounded-lg border ${
            shippingOption === "pickup"
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200"
          }`}
          onPress={() => setShippingOption("pickup")}
        >
          <Text className="font-semibold text-gray-800">
            Store Pickup - Gratis
          </Text>
          <Text className="text-gray-500 text-sm">
            Listo para recoger dentro de 1-2 horas
          </Text>
        </TouchableOpacity>
        {/* <TouchableOpacity
          className={`p-4 rounded-lg mb-3 border ${
            shippingOption === "delivery"
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200"
          }`}
          onPress={() => setShippingOption("delivery")}
        > */}
          <Text className="font-semibold text-gray-500">
            Entrega En Casa - $30.00
          </Text>
          <Text className="text-gray-500 text-sm">
            Se enviara dentro de 2-3 horas en horario laboral
          </Text>
        {/* </TouchableOpacity> */}
      </View>

      {/* Shipping Address */}
      {shippingOption === "delivery" && (
        <View className="bg-white rounded-lg shadow-sm mb-4 p-4">
          <Text className="text-xl font-bold mb-4">Shipping Address</Text>
          <TextInput
            className="border border-gray-300 rounded-lg p-3 mb-3"
            placeholder="Full Name"
            value={shippingAddress.fullName}
            onChangeText={(value) => handleAddressChange("fullName", value)}
          />
          <TextInput
            className="border border-gray-300 rounded-lg p-3 mb-3"
            placeholder="Address"
            value={shippingAddress.address}
            onChangeText={(value) => handleAddressChange("address", value)}
          />
          <View className="flex-row gap-3 mb-3">
            <TextInput
              className="flex-1 border border-gray-300 rounded-lg p-3"
              placeholder="City"
              value={shippingAddress.city}
              onChangeText={(value) => handleAddressChange("city", value)}
            />
            <TextInput
              className="flex-1 border border-gray-300 rounded-lg p-3"
              placeholder="ZIP Code"
              value={shippingAddress.zipCode}
              onChangeText={(value) => handleAddressChange("zipCode", value)}
            />
          </View>
          <TextInput
            className="border border-gray-300 rounded-lg p-3"
            placeholder="Phone Number"
            value={shippingAddress.phone}
            onChangeText={(value) => handleAddressChange("phone", value)}
            keyboardType="phone-pad"
          />
        </View>
      )}

      {/* Order Summary */}
      <View className="bg-white rounded-lg shadow-sm p-4">
        <Text className="text-xl font-bold mb-4">Resumen de compra</Text>
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">Subtotal:</Text>
          <Text className="text-gray-800">${subtotal.toFixed(2)}</Text>
        </View>
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">Envio:</Text>
          <Text className="text-gray-800">${shippingCost.toFixed(2)}</Text>
        </View>
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">Impuesto:</Text>
          <Text className="text-gray-800">${tax.toFixed(2)}</Text>
        </View>
        <View className="border-t border-gray-200 pt-2 mt-2">
          <View className="flex-row justify-between mb-4">
            <Text className="text-lg font-bold">Total:</Text>
            <Text className="text-lg font-bold">${total.toFixed(2)}</Text>
          </View>
        </View>

        <TouchableOpacity
          className="bg-blue-500 py-2 mb-2 rounded-lg mb-3"
          onPress={() => handleCheckout("efectivo")}
        >
          <Text className="text-white font-semibold text-center text-lg">
            Pagar en efectivo
          </Text>
        </TouchableOpacity>
        {/* <TouchableOpacity
          className="bg-blue-500 py-2 rounded-lg mb-3"
          onPress={handleCreditCardPayment}
        >
          <Text className="text-white font-semibold text-center text-lg">
            Pay with Credit Card
          </Text>
        </TouchableOpacity>

        <Text className="text-center text-gray-500 text-sm">
          Secure payment powered by SSL encryption
        </Text> */}
      </View>
    </ScrollView>
  );
}
