import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native"
import { Link } from "expo-router"
import { useRandomProducts } from "../hooks/product/useRandomProducts"
import ProductCard from "./ProductCard"

export default function HomeScreen({ navigation }) {
  const { products, categories } = useRandomProducts()

  const navigateToProducts = () => {
    navigation.navigate("Products")
  }

  const navigateToProductDetail = (productId) => {
    navigation.navigate("ProductDetail", { id: productId })
  }

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Hero Section */}
      <View className="bg-gray-100 py-20 px-4">
        <View className="items-center">
          <Text className="text-4xl font-bold text-gray-800 mb-4 text-center">Bienvenido a PaperCraft</Text>
          <Text className="text-xl text-gray-600 mb-8 text-center">Descubre nuestros productos</Text>

          <Link asChild href="/productsScreen" >
          <TouchableOpacity className="bg-blue-500 px-6 py-3 rounded-lg" >
              <Text className="text-white font-semibold text-lg">Compra Ahora</Text>
          </TouchableOpacity>
        </Link>

        </View>
      </View>

      {/* Categories Section */}
      {/* <View className="py-16 px-4">
        <Text className="text-3xl font-bold text-gray-800 mb-8 text-center">Categories</Text>
        <View className="flex-row flex-wrap justify-between">
          {categories.map((category, index) => (
            <TouchableOpacity
              key={category._id}
              className="w-[48%] bg-white p-4 rounded-lg shadow-sm mb-4 items-center"
              onPress={navigateToProducts}
            >
              <Text className="text-4xl mb-2">{category.icon}</Text>
              <Text className="text-lg font-semibold text-gray-800 text-center">{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View> */}

      {/* Featured Products Section */}
      <View className="py-16 bg-gray-50 px-4 ">
        <Text className="text-3xl font-bold text-gray-800 mb-8 text-center">Mejores Productos</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={true} className="flex-row flex-wrap">
          {products.map((product) => (
            <ProductCard product={product} variant="horizontal" key={product._id}/>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  )
}
