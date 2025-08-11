import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "../hooks/context/authContext";
import useCart from "../hooks/cart/useCart";

function ProductCart({ product, variant = "grid" }) {
  const { userData } = useAuth();
  const userId = userData._id;

  const { addProductToCart } = useCart(userId);

  // Define estilos condicionales
  const containerClass =
    variant === "horizontal"
      ? "w-56 mr-4 bg-white rounded-lg shadow-sm mb-4"
      : "w-[48%] bg-white rounded-lg shadow-sm mb-4";

  const imageClass =
    variant === "horizontal"
      ? "w-full h-32 rounded-t-lg"
      : "w-full h-48 rounded-t-lg";

  return (
    <Link href={`/${product._id}`} asChild>
      <TouchableOpacity className={containerClass}>
        <Image
          source={{ uri: product.image }}
          className={imageClass}
          resizeMode="cover"
        />
        <View className="p-4">
          <Text className="text-lg font-semibold text-gray-800 mb-2">
            {product.name}
          </Text>
          <Text className="text-gray-600 mb-2">{product.price}</Text>
          <View className="flex-row items-center mb-2">
            <View className="flex-row mr-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Text
                  key={star}
                  className={`text-lg ${star <= product.averageRating ? "text-yellow-400" : "text-gray-300"}`}
                >
                  ★
                </Text>
              ))}
            </View>
            <Text className="text-gray-500 text-sm">
              {product.averageRating}/5
            </Text>
          </View>
          <Text className="text-sm text-gray-500 mb-4">{product.category}</Text>
          <TouchableOpacity
            className="bg-blue-500 py-2 px-4 rounded-lg"
            onPress={() =>
              addProductToCart(
                product._id,
                product.price,
                product.name,
                product.image
              )
            }
          >
            <Text className="text-white font-semibold text-center">
              Agregar
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Link>
  );
}

export default ProductCart;
