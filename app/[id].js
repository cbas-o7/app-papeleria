"use client";

import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { useProduct } from "../hooks/product/useProductById";
import { useComments } from "../hooks/comment/useComment";
import { useAuth } from "../hooks/context/authContext";
import useCart from "../hooks/cart/useCart";

const StarRating = ({ rating }) => {
  return (
    <View className="flex-row">
      {[1, 2, 3, 4, 5].map((star) => (
        <Text
          key={star}
          className={`text-xl ${star <= rating ? "text-yellow-400" : "text-gray-300"}`}
        >
          ★
        </Text>
      ))}
    </View>
  );
};

export default function ProductDetailScreen() {
  const route = useRoute();
  const { id } = route.params;
  //const product = products.find((p) => p.id === Number(id))
  //const [comments, setComments] = useState(initialComments)
  const [newComment, setNewComment] = useState({
    author: "",
    content: "",
    rating: 5,
  });

  const { userData } = useAuth();
  const userId = userData._id;

  const { addProductToCart } = useCart(userId);

  const { product } = useProduct({ id });
  const {
    comments,
    userComment,
    submitComment,
    handleChange,
    isCommentChanged,
  } = useComments(id, "679223f140fed36595b74944");

  if (!product) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-xl text-gray-700">Product not found</Text>
      </View>
    );
  }

  const averageRating =
    comments.length > 0
      ? comments.reduce((sum, c) => sum + c.rating, 0) / comments.length
      : 0;

  const handleCommentSubmit = () => {
    if (newComment.author.trim() && newComment.content.trim()) {
      setComments([...comments, { ...newComment, id: comments.length + 1 }]);
      setNewComment({ author: "", content: "", rating: 5 });
      Alert.alert(
        "Review Submitted",
        "Your review has been added successfully!"
      );
    } else {
      Alert.alert(
        "Missing Information",
        "Please fill in your name and review content."
      );
    }
  };

  const handleRatingClick = (rating) => {
    setNewComment({ ...newComment, rating });
  };

  return (
    <ScrollView className="flex-1 bg-white px-4 py-5">
      {/* Product Details */}
      <View className="mb-8">
        <Image
          source={{ uri: product.image }}
          className="w-full h-64 rounded-lg mb-4"
          resizeMode="cover"
        />
        <Text className="text-3xl font-bold mb-2">{product.name}</Text>
        <View className="flex-row items-center mb-3">
          <StarRating rating={Math.round(averageRating)} />
          <Text className="ml-2 text-gray-600">({averageRating}/5)</Text>
        </View>
        <Text className="text-2xl text-gray-700 mb-4">{product.price}</Text>
        <Text className="text-gray-700 mb-6">{product.description}</Text>
        <TouchableOpacity
          className="bg-blue-500 py-3 rounded-lg"
          onPress={() =>
              addProductToCart(
                product._id,
                product.price,
                product.name,
                product.image
              )
            }
        >
          <Text className="text-white font-semibold text-center text-lg">
            Agregar A Carrito
          </Text>
        </TouchableOpacity>
      </View>

      {/* Customer Reviews */}
      <View className="mb-8">
        <Text className="text-2xl font-bold mb-4">Reseñas De Clientes</Text>
        <View className="space-y-4">
          {comments.map((comment) => (
            <View key={comment._id} className="bg-gray-100 p-4 rounded-lg mb-2">
              <View className="flex-row justify-between items-center mb-2">
                <Text className="font-semibold text-lg">{comment.author}</Text>
                <StarRating rating={comment.rating} />
              </View>
              <Text className="text-gray-700">{comment.content}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Leave a Review Form */}
      {/* <View>
        <Text className="text-2xl font-bold mb-4">Leave a Review</Text>
        <View className="mb-4">
          <Text className="text-gray-700 mb-2">Name</Text>
          <TextInput
            className="border border-gray-300 rounded-lg p-3 text-base"
            value={newComment.author}
            onChangeText={(text) =>
              setNewComment({ ...newComment, author: text })
            }
            placeholder="Your Name"
            placeholderTextColor="#9ca3af"
          />
        </View>
        <View className="mb-4">
          <Text className="text-gray-700 mb-2">Review</Text>
          <TextInput
            className="border border-gray-300 rounded-lg p-3 text-base h-24"
            value={newComment.content}
            onChangeText={(text) =>
              setNewComment({ ...newComment, content: text })
            }
            placeholder="Write your review here..."
            placeholderTextColor="#9ca3af"
            multiline
            textAlignVertical="top"
          />
        </View>
        <View className="mb-6">
          <Text className="text-gray-700 mb-2">Rating</Text>
          <View className="flex-row items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => handleRatingClick(star)}
                className="p-1"
              >
                <Text
                  className={`text-3xl ${star <= newComment.rating ? "text-yellow-400" : "text-gray-300"}`}
                >
                  ★
                </Text>
              </TouchableOpacity>
            ))}
            <Text className="ml-3 text-gray-600">({newComment.rating}/5)</Text>
          </View>
        </View>
        <TouchableOpacity
          className="bg-green-500 py-3 rounded-lg"
          onPress={handleCommentSubmit}
        >
          <Text className="text-white font-semibold text-center text-lg">
            Submit Review
          </Text>
        </TouchableOpacity>
      </View> */}
    </ScrollView>
  );
}
