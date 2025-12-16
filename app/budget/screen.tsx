import React, { useState } from "react";
import { View, ScrollView, TouchableOpacity, Text, StyleSheet, Modal, TextInput, Pressable, Alert } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import tw from "twrnc";
import { Picker } from '@react-native-picker/picker';

import BudgetCard from "./components/BudgetCard";
import CategoryItem from "./components/CategoryItem";
import SegmentedButton from "./components/SegmentedButton";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import { useBudgets } from "@/hooks/use-budgets";

const BudgetScreen: React.FC = () => {
  const [filter, setFilter] = useState<"Active" | "Exceeded">("Active");
  const [isAddModalVisible, setAddModalVisible] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryLimit, setNewCategoryLimit] = useState("");
  const { paddedContainer, horizontalGutter } = useResponsiveLayout();
  const { months, selectedMonth, setSelectedMonth, monthlyBudgets, addBudgetCategory } = useBudgets();

  const currentMonthData = monthlyBudgets[selectedMonth] || {
    total: 0,
    spent: 0,
    categories: [],
  };

  const handleAddBudget = () => {
    if (!newCategoryName.trim()) {
      Alert.alert("Add budget", "Please enter a category name.");
      return;
    }

    const parsedLimit = parseFloat(newCategoryLimit);
    if (Number.isNaN(parsedLimit) || parsedLimit <= 0) {
      Alert.alert("Add budget", "Enter a valid limit amount.");
      return;
    }

    addBudgetCategory({
      name: newCategoryName.trim(),
      limit: parsedLimit,
      month: selectedMonth,
    });

    setNewCategoryName("");
    setNewCategoryLimit("");
    setAddModalVisible(false);
  };

  return (
    <View style={tw`flex-1 bg-gray-100`}>
      {/* Top App Bar */}
      <View style={[tw`bg-gray-100`, paddedContainer, styles.topBar]}>
        <View style={tw`flex-col gap-1`}>
          <Text style={tw`text-gray-900 text-2xl font-bold`}>Budgets</Text>
          <View style={tw`flex-row justify-end`}>
            <View style={tw`flex-row items-center bg-white rounded-lg p-1 shadow`}>
              <MaterialIcons name="calendar-today" size={18} color="#718096" />
              <Picker
                selectedValue={selectedMonth}
                onValueChange={(itemValue) => setSelectedMonth(itemValue)}
                style={{ width: 160, color: "#1A202C" }}
                itemStyle={{ fontSize: 14 }}
              >
                {months.map((month) => (
                  <Picker.Item key={month} label={month} value={month} />
                ))}
              </Picker>
              <MaterialIcons name="expand-more" size={18} color="#718096" />
            </View>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={[tw`pb-24`, paddedContainer, styles.scrollContent]}>
        <BudgetCard total={currentMonthData.total} spent={currentMonthData.spent} />

        {/* Segmented Buttons */}
        <View style={tw`flex-row bg-gray-200 rounded-xl p-1 mb-6`}>
          {["Active", "Exceeded"].map((item) => (
            <SegmentedButton
              key={item}
              label={item}
              selected={filter === item}
              onPress={() => setFilter(item as "Active" | "Exceeded")}
            />
          ))}
        </View>

        {/* Budget Categories */}
        {currentMonthData.categories
          .filter((cat) =>
            filter === "Active" ? cat.spent <= cat.total : cat.spent > cat.total
          )
          .map((cat) => (
            <CategoryItem key={cat.name} {...cat} />
          ))}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[
          tw`absolute bottom-6 w-16 h-16 bg-blue-600 rounded-full justify-center items-center shadow-lg`,
          { right: horizontalGutter },
        ]}
        onPress={() => setAddModalVisible(true)}
      >
        <MaterialIcons name="add" size={32} color="white" />
      </TouchableOpacity>

      <Modal
        visible={isAddModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setAddModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add Budget</Text>

            <TextInput
              placeholder="Category name"
              value={newCategoryName}
              onChangeText={setNewCategoryName}
              style={styles.input}
              placeholderTextColor="#A0AEC0"
            />
            <TextInput
              placeholder="Limit amount (e.g. 250)"
              value={newCategoryLimit}
              onChangeText={setNewCategoryLimit}
              style={styles.input}
              keyboardType="numeric"
              placeholderTextColor="#A0AEC0"
            />

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setAddModalVisible(false);
                  setNewCategoryName("");
                  setNewCategoryLimit("");
                }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.modalButton, styles.saveButton]} onPress={handleAddBudget}>
                <Text style={styles.saveText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default BudgetScreen;

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: 16,
    rowGap: 12,
  },
  topBar: {
    paddingTop: 24,
    paddingBottom: 12,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A202C",
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    color: "#1A202C",
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 4,
  },
  modalButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  cancelButton: {
    backgroundColor: "#EDF2F7",
  },
  saveButton: {
    backgroundColor: "#2563EB",
  },
  cancelText: {
    color: "#4A5568",
    fontSize: 15,
    fontWeight: "600",
  },
  saveText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
});
