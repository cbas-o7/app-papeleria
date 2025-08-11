"use client"

import { useState } from "react"
import { View, Text, ScrollView, TouchableOpacity, Image, Modal } from "react-native"
import ProductCard from "../components/ProductCard"
import { useProducts } from "../hooks/product/useProducts"

export default function ProductsScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [priceFilter, setPriceFilter] = useState("")
  const [ratingFilter, setRatingFilter] = useState("")
  const [showPriceModal, setShowPriceModal] = useState(false)
  const [showRatingModal, setShowRatingModal] = useState(false)

  const { products, categories } = useProducts()

  const getFilteredAndSortedProducts = () => {
    let filteredProducts =
      selectedCategory === "Todos" ? products : products.filter((product) => product.category === selectedCategory)

    // Apply rating filter
    if (ratingFilter === "4plus") {
      filteredProducts = filteredProducts.filter((product) => product.averageRating >= 4)
    }

    // Apply sorting
    if (priceFilter === "lowToHigh") {
      filteredProducts.sort(
        (a, b) => parseFloat(a.price.replace(/[^0-9.]/g, "")) - parseFloat(b.price.replace(/[^0-9.]/g, ""))
      );
    } else if (priceFilter === "highToLow") {
      filteredProducts.sort(
        (a, b) => parseFloat(b.price.replace(/[^0-9.]/g, "")) - parseFloat(a.price.replace(/[^0-9.]/g, ""))
      );
    } else if (ratingFilter === "highToLow") {
      filteredProducts.sort((a, b) => b.averageRating - a.averageRating)
    } else if (ratingFilter === "lowToHigh") {
      filteredProducts.sort((a, b) => a.averageRating - b.averageRating)
    }

    return filteredProducts
  }

  const clearFilters = () => {
    setPriceFilter("")
    setRatingFilter("")
  }

  const navigateToProductDetail = (productId) => {
    navigation.navigate("ProductDetail", { id: productId })
  }

  const filteredProducts = getFilteredAndSortedProducts()

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1 px-4 py-5">
        <Text className="text-center text-4xl font-bold mb-2">Nuestra Coleccion</Text>

        {/* Filters Section */}
        <View className="flex-row flex-wrap gap-3 items-center mb-4">
          {/* Price Filter */}
          <TouchableOpacity
            className="border border-gray-300 px-4 py-2 rounded-lg flex-row items-center"
            onPress={() => setShowPriceModal(true)}
          >
            <Text className="text-gray-700">Precio</Text>
            {priceFilter && <View className="w-2 h-2 bg-blue-500 rounded-full ml-2" />}
          </TouchableOpacity>

          {/* Rating Filter */}
          <TouchableOpacity
            className="border border-gray-300 px-4 py-2 rounded-lg flex-row items-center"
            onPress={() => setShowRatingModal(true)}
          >
            <Text className="text-gray-700">Rating</Text>
            {ratingFilter && <View className="w-2 h-2 bg-blue-500 rounded-full ml-2" />}
          </TouchableOpacity>

          {/* Clear Filters */}
          {(priceFilter || ratingFilter) && (
            <TouchableOpacity className="border border-red-300 px-3 py-2 rounded-lg" onPress={clearFilters}>
              <Text className="text-red-600 text-sm">Limpiar Filtros</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Results Count */}
        <Text className="text-gray-500 mb-4">
          {filteredProducts.length} producto{filteredProducts.length !== 1 ? "s" : ""} encontrado{filteredProducts.length !== 1 ? "s" : ""}
        </Text>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          {categories.map((category) => (
            <TouchableOpacity
              key={category._id}
              className={`px-4 py-2 rounded-lg mr-2 ${selectedCategory === category.name ? "bg-blue-500" : "bg-gray-100"}`}
              onPress={() => setSelectedCategory(category.name)}
            >
              <Text className={`${selectedCategory === category.name ? "text-white" : "text-gray-700"}`}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <View className="flex-row flex-wrap justify-between">
            {filteredProducts.map((product) => (
              <ProductCard product={product} variant="grid" key={product._id}/>
            ))}
          </View>
        ) : (
          <View className="items-center py-10">
            <Text className="text-xl text-gray-500 mb-2">No se encontraron productos</Text>
            <Text className="text-gray-500 mb-4 text-center">
              Intenta con otro filtro o categoría
            </Text>
            <TouchableOpacity className="bg-blue-500 px-4 py-2 rounded-lg" onPress={clearFilters}>
              <Text className="text-white">Limpiar filtros</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Price Filter Modal */}
      <Modal visible={showPriceModal} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black bg-opacity-50">
          <View className="bg-white rounded-t-3xl p-6">
            <Text className="text-xl font-bold mb-4">Ordenar por precio</Text>
            <TouchableOpacity
              className={`py-3 px-4 rounded-lg mb-2 ${priceFilter === "lowToHigh" ? "bg-blue-100" : "bg-gray-100"}`}
              onPress={() => {
                setPriceFilter("lowToHigh")
                setRatingFilter("")
                setShowPriceModal(false)
              }}
            >
              <Text className="text-gray-800">Bajo a Alto</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`py-3 px-4 rounded-lg mb-4 ${priceFilter === "highToLow" ? "bg-blue-100" : "bg-gray-100"}`}
              onPress={() => {
                setPriceFilter("highToLow")
                setRatingFilter("")
                setShowPriceModal(false)
              }}
            >
              <Text className="text-gray-800">Alto a Bajo</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gray-200 py-3 rounded-lg" onPress={() => setShowPriceModal(false)}>
              <Text className="text-center text-gray-800">Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Rating Filter Modal */}
      <Modal visible={showRatingModal} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black bg-opacity-50">
          <View className="bg-white rounded-t-3xl p-6">
            <Text className="text-xl font-bold mb-4">Ordenar por Rating</Text>
            <TouchableOpacity
              className={`py-3 px-4 rounded-lg mb-2 ${ratingFilter === "highToLow" ? "bg-blue-100" : "bg-gray-100"}`}
              onPress={() => {
                setRatingFilter("highToLow")
                setPriceFilter("")
                setShowRatingModal(false)
              }}
            >
              <Text className="text-gray-800">Alto a Bajo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`py-3 px-4 rounded-lg mb-2 ${ratingFilter === "lowToHigh" ? "bg-blue-100" : "bg-gray-100"}`}
              onPress={() => {
                setRatingFilter("lowToHigh")
                setPriceFilter("")
                setShowRatingModal(false)
              }}
            >
              <Text className="text-gray-800">Bajo a Alto</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`py-3 px-4 rounded-lg mb-4 ${ratingFilter === "4plus" ? "bg-blue-100" : "bg-gray-100"}`}
              onPress={() => {
                setRatingFilter("4plus")
                setPriceFilter("")
                setShowRatingModal(false)
              }}
            >
              <Text className="text-gray-800">4★ o mas</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gray-200 py-3 rounded-lg" onPress={() => setShowRatingModal(false)}>
              <Text className="text-center text-gray-800">Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}
