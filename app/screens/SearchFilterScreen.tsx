import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity } from "react-native";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import { useRouter } from "expo-router";

export default function SearchFilterScreen() {
  const router = useRouter();

  const [minAmount, setMinAmount] = useState(50);
  const [maxAmount, setMaxAmount] = useState(200);

  return (
    <ScrollView className="flex-1 bg-white px-4 py-6">
      {/* Search Bar */}
      <View className="w-full bg-gray-100 rounded-2xl p-4 mb-6">
        <TextInput
          placeholder="Search..."
          className="text-lg"
          placeholderTextColor="#999"
        />
      </View>

      {/* Filters Header */}
      <View className="mb-4">
        <Text className="text-2xl font-bold">Filter your search</Text>
        <Text className="text-lg text-gray-500">Set parameters to refine your search</Text>
      </View>

      {/* Time Range */}
      <View className="mb-6">
        <Text className="text-xl font-semibold mb-2">Time Range</Text>
        <View className="flex-row justify-between items-center">
          <Text>Start:</Text>
          <TextInput
            placeholder="00:00"
            keyboardType="numeric"
            className="border border-gray-300 w-24 p-2 rounded-xl text-center"
          />
        </View>

        <View className="flex-row justify-between items-center mt-2">
          <Text>End:</Text>
          <TextInput
            placeholder="00:00"
            keyboardType="numeric"
            className="border border-gray-300 w-24 p-2 rounded-xl text-center"
          />
        </View>
      </View>

      {/* Amount Range */}
      <View className="mb-6">
        <Text className="text-xl font-semibold mb-4">Amount Range</Text>

        <View className="mx-2">
          <MultiSlider
            values={[minAmount, maxAmount]}
            min={0}
            max={500}
            step={5}
            onValuesChange={(values) => {
              setMinAmount(values[0]);
              setMaxAmount(values[1]);
            }}
            sliderLength={300}
            selectedStyle={{ backgroundColor: "#4F46E5" }}
            markerStyle={{
              height: 20,
              width: 20,
              backgroundColor: "#4F46E5",
            }}
          />
        </View>

        <Text className="text-center mt-2 text-lg">
          ${minAmount} - ${maxAmount}
        </Text>
      </View>

      {/* Categories */}
      <View className="mb-6">
        <Text className="text-xl font-semibold mb-3">Category</Text>
        <View className="flex-row flex-wrap gap-2">
          {["Food", "Transport", "Utilities", "Health", "Entertainment", "Shopping", "Other"].map(
            (item) => (
              <TouchableOpacity
                key={item}
                className="border border-gray-400 px-4 py-2 rounded-full"
              >
                <Text>{item}</Text>
              </TouchableOpacity>
            )
          )}
        </View>
      </View>

      {/* Buttons */}
      <View className="mt-4 mb-10">
        <TouchableOpacity
          className="w-full bg-gray-900 py-4 rounded-2xl mb-3"
          onPress={() => router.back()}
        >
          <Text className="text-white text-center text-lg font-semibold">Apply Filters</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="w-full bg-gray-200 py-4 rounded-2xl"
          onPress={() => {
            setMinAmount(50);
            setMaxAmount(200);
          }}
        >
          <Text className="text-center text-lg font-semibold text-gray-700">Reset</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
