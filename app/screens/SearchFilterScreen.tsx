import Slider from "@react-native-community/slider";
import React from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";

import { Palette } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import { useExpenses } from "@/hooks/use-expenses";

const categories = [
  "Food",
  "Transport",
  "Utilities",
  "Health",
  "Entertainment",
  "Shopping",
  "Other",
];
const timeRanges = ["Today", "Last 7 days", "Last 30 days", "Custom"];

export default function SearchFilterScreen() {
  const { paddedContainer } = useResponsiveLayout();
  const { filters, setFilters, filteredExpenses } = useExpenses();

  const toggleCategory = (category: string) => {
    setFilters({
      categories: filters.categories.includes(category)
        ? filters.categories.filter((item) => item !== category)
        : [...filters.categories, category],
    });
  };

  const handleApply = () => {
    // Filters are already applied in real time via useExpenses.
    // This handler simply keeps the user on this screen so they can
    // review the live "Matching expenses" results below.
  };

  const handleReset = () => {
    setFilters({
      query: "",
      minAmount: 0,
      maxAmount: 1000,
      categories: [],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={[styles.content, paddedContainer]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Filter your search</Text>
            <Text style={styles.subtitle}>Dial in the data you need</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Search term</Text>
          <View style={styles.searchRow}>
            <MaterialIcons name="search" size={20} color={Palette.mutedLight} />
            <TextInput
              value={filters.query}
              onChangeText={(text) => setFilters({ query: text })}
              placeholder="Receipt, merchant, tag"
              style={styles.input}
              placeholderTextColor={Palette.mutedLight}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Time range</Text>
          <View style={styles.chipRow}>
            {timeRanges.map((range) => (
              <TouchableOpacity
                key={range}
                style={[styles.chip, styles.chip /* reserved for future time filtering */]}
                onPress={() => {}}
              >
                <Text style={styles.chipText}>
                  {range}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.rangeInputs}>
            <View style={styles.rangeField}>
              <Text style={styles.rangeLabel}>Start</Text>
              <TextInput
                value={"08:00"}
                onChangeText={() => {}}
                placeholder="08:00"
                style={styles.rangeInput}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.rangeField}>
              <Text style={styles.rangeLabel}>End</Text>
              <TextInput
                value={"22:00"}
                onChangeText={() => {}}
                placeholder="22:00"
                style={styles.rangeInput}
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Amount range</Text>
          <View style={styles.sliderRow}>
            <Text style={styles.sliderLabel}>Min: ${filters.minAmount.toFixed(0)}</Text>
            <Text style={styles.sliderLabel}>Max: ${filters.maxAmount.toFixed(0)}</Text>
          </View>
          <Slider
            value={filters.minAmount}
            minimumValue={0}
            maximumValue={filters.maxAmount - 5}
            step={5}
            onValueChange={(value) =>
              setFilters({ minAmount: Math.min(value, filters.maxAmount - 5) })
            }
            minimumTrackTintColor={Palette.primary}
            maximumTrackTintColor={Palette.borderLight}
            thumbTintColor={Palette.primary}
          />
          <Slider
            value={filters.maxAmount}
            minimumValue={filters.minAmount + 5}
            maximumValue={1000}
            step={5}
            onValueChange={(value) =>
              setFilters({ maxAmount: Math.max(value, filters.minAmount + 5) })
            }
            minimumTrackTintColor={Palette.secondary}
            maximumTrackTintColor={Palette.borderLight}
            thumbTintColor={Palette.secondary}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Categories</Text>
          <View style={styles.categoryGrid}>
            {categories.map((category) => {
              const active = filters.categories.includes(category);
              return (
                <TouchableOpacity
                  key={category}
                  style={[styles.categoryChip, active && styles.categoryChipActive]}
                  onPress={() => toggleCategory(category)}
                >
                  <Text style={[styles.categoryText, active && styles.categoryTextActive]}>{category}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.buttonRow}>
          <Pressable style={styles.primaryBtn} onPress={handleApply}>
            <Text style={styles.primaryBtnText}>Apply filters</Text>
          </Pressable>
          <Pressable style={styles.secondaryBtn} onPress={handleReset}>
            <Text style={styles.secondaryBtnText}>Reset</Text>
          </Pressable>
        </View>

        {/* Live results preview */}
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsTitle}>Matching expenses</Text>
          <Text style={styles.resultsCount}>{filteredExpenses.length} found</Text>
        </View>
        <View style={styles.resultsList}>
          {filteredExpenses.map((expense) => (
            <View key={expense.id} style={styles.resultItem}>
              <View style={styles.resultLeft}>
                <View style={styles.resultAvatar}>
                  <Text style={styles.resultAvatarText}>{expense.title.charAt(0)}</Text>
                </View>
                <View>
                  <Text style={styles.resultTitle}>{expense.title}</Text>
                  <Text style={styles.resultSub}>{expense.sub}</Text>
                </View>
              </View>
              <Text style={styles.resultAmount}>-${expense.amount.toFixed(2)}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.backgroundLight,
  },
  content: {
    padding: 20,
    gap: 18,
    paddingBottom: 48,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: Palette.textLight,
  },
  subtitle: {
    color: Palette.mutedLight,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  cardLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: Palette.textLight,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    paddingHorizontal: 14,
    height: 48,
  },
  input: {
    flex: 1,
    color: Palette.textLight,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Palette.borderLight,
  },
  chipText: {
    color: Palette.mutedLight,
    fontWeight: "500",
  },
  activeChip: {
    backgroundColor: "rgba(11,105,255,0.1)",
    borderColor: Palette.primary,
  },
  activeChipText: {
    color: Palette.primary,
  },
  rangeInputs: {
    flexDirection: "row",
    gap: 12,
  },
  rangeField: {
    flex: 1,
    gap: 6,
  },
  rangeLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: Palette.mutedLight,
    textTransform: "uppercase",
  },
  rangeInput: {
    borderWidth: 1,
    borderColor: Palette.borderLight,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: Palette.textLight,
    backgroundColor: "#fff",
  },
  sliderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sliderLabel: {
    fontWeight: "600",
    color: Palette.textLight,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.borderLight,
  },
  categoryChipActive: {
    backgroundColor: Palette.primary,
    borderColor: Palette.primary,
  },
  categoryText: {
    fontWeight: "600",
    color: Palette.mutedLight,
  },
  categoryTextActive: {
    color: "#fff",
  },
  buttonRow: {
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: Palette.textLight,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
  },
  primaryBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryBtn: {
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Palette.borderLight,
  },
  secondaryBtnText: {
    color: Palette.mutedLight,
    fontWeight: "600",
  },
  resultsHeader: {
    marginTop: 12,
    marginBottom: 4,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Palette.textLight,
  },
  resultsCount: {
    fontSize: 14,
    color: Palette.mutedLight,
  },
  resultsList: {
    gap: 8,
  },
  resultItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Palette.borderLight,
  },
  resultLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  resultAvatar: {
    height: 32,
    width: 32,
    borderRadius: 16,
    backgroundColor: "rgba(11,105,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  resultAvatarText: {
    color: Palette.primary,
    fontWeight: "700",
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Palette.textLight,
  },
  resultSub: {
    fontSize: 12,
    color: Palette.mutedLight,
  },
  resultAmount: {
    fontSize: 14,
    fontWeight: "600",
    color: Palette.textLight,
  },
});
