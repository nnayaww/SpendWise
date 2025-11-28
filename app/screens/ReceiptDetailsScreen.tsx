import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const ReceiptDetailsScreen = () => {
  const [merchant, setMerchant] = useState("The Corner Cafe");
  const [amount, setAmount] = useState("24.50");
  const [date, setDate] = useState("Oct 26, 2023");
  const [category, setCategory] = useState("Food & Drink");
  const [notes, setNotes] = useState("");

  return (
    <View className="flex-1 bg-white dark:bg-[#101722]">
      {/* Top App Bar */}
      <View className="flex flex-row items-center justify-between p-4 border-b border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-[#101722]/80">
        
        <TouchableOpacity className="p-2">
          <MaterialIcons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>

        <Text className="text-lg font-bold text-black dark:text-white">
          Receipt Details
        </Text>

        <TouchableOpacity>
          <Text className="text-[#0b6aef] font-bold text-base">Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="p-4">

        {/* Header Image */}
        <ImageBackground
          source={{
            uri:
              "https://lh3.googleusercontent.com/aida-public/AB6AXuBMs5wIPAPTnjWDS42Ss3qbHDRLmQOE4rn8UM_U4LmoNDtfZ-EhUQdhfPloazyxolzT9lggYfD7AuuMSeY58zW7VkpY8vDKsvfhl83LmxTui--KIu1JMBtL7tss15r657WjGeE2ZGHFkIZ2MxNc2EhXifF5wjuY_WjyZQfP_pz6wjuCqBEPs0REtuXcqn5MEO-Bzmo4imJuXNdD8Es-3blegiGar_5MZ9xJiBbcadIWXd6sKliEUNFCZwUa6tfqyLM5gja314v5gZo"
          }}
          className="w-full h-64 rounded-xl overflow-hidden shadow"
          imageStyle={{ borderRadius: 12 }}
        ></ImageBackground>

        {/* Form Fields */}
        <View className="mt-6 space-y-4">

          {/* Merchant */}
          <View>
            <Text className="text-sm text-gray-500 dark:text-gray-400 mb-2">Merchant</Text>
            <TextInput
              value={merchant}
              onChangeText={setMerchant}
              className="h-14 bg-white dark:bg-[#101722] border border-gray-300 dark:border-gray-700 rounded-lg px-4 text-black dark:text-white"
            />
          </View>

          {/* Row: Amount + Date */}
          <View className="flex-row space-x-4">
            {/* Amount */}
            <View className="flex-1">
              <Text className="text-sm text-gray-500 mb-2 dark:text-gray-400">
                Total Amount
              </Text>
              <View className="relative">
                <Text className="absolute left-3 top-4 text-gray-400">$</Text>
                <TextInput
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="decimal-pad"
                  className="h-14 bg-white dark:bg-[#101722] border border-gray-300 dark:border-gray-700 rounded-lg pl-8 px-4 text-black dark:text-white"
                />
              </View>
            </View>

            {/* Date */}
            <View className="flex-1">
              <Text className="text-sm text-gray-500 mb-2 dark:text-gray-400">Date</Text>
              <View className="flex-row items-center border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#101722]">
                <TextInput
                  value={date}
                  onChangeText={setDate}
                  className="flex-1 h-14 px-4 text-black dark:text-white"
                />
                <MaterialIcons
                  name="calendar-today"
                  size={22}
                  color="#555"
                  style={{ marginRight: 12 }}
                />
              </View>
            </View>
          </View>

          {/* Category */}
          <View>
            <Text className="text-sm text-gray-500 dark:text-gray-400 mb-2">Category</Text>
            <View className="flex-row items-center border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#101722] rounded-lg px-4">
              <MaterialIcons name="restaurant" size={22} color="#FF8A00" />
              <TextInput
                value={category}
                onChangeText={setCategory}
                className="flex-1 h-14 px-3 text-black dark:text-white"
              />
              <MaterialIcons name="expand-more" size={26} color="#777" />
            </View>
          </View>

          {/* Notes */}
          <View>
            <Text className="text-sm text-gray-500 dark:text-gray-400 mb-2">Notes</Text>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Add a note..."
              multiline
              className="h-28 bg-white dark:bg-[#101722] border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 text-black dark:text-white"
            />
          </View>
        </View>

        {/* Action Buttons */}
        <View className="flex-row justify-center mt-6 space-x-8">
          {/* Share */}
          <TouchableOpacity className="items-center">
            <View className="w-12 h-12 bg-[#0b6aef20] rounded-full items-center justify-center">
              <MaterialIcons name="share" size={24} color="#0b6aef" />
            </View>
            <Text className="text-xs text-black dark:text-white mt-1">Share</Text>
          </TouchableOpacity>

          {/* Export */}
          <TouchableOpacity className="items-center">
            <View className="w-12 h-12 bg-[#0b6aef20] rounded-full items-center justify-center">
              <MaterialIcons name="download" size={24} color="#0b6aef" />
            </View>
            <Text className="text-xs text-black dark:text-white mt-1">Export</Text>
          </TouchableOpacity>
        </View>

        {/* Delete Button */}
        <TouchableOpacity className="mt-10 mb-6 h-14 border border-red-500 bg-transparent rounded-lg flex-row items-center justify-center space-x-2">
          <MaterialIcons name="delete" size={22} color="#DC3545" />
          <Text className="text-red-600 font-bold">Delete Receipt</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ReceiptDetailsScreen;
