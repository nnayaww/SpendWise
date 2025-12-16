import Slider from "@react-native-community/slider";
import React, { useState } from "react";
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

import { useRouter } from "expo-router";
import { Palette } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";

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
  const router = useRouter();
  const { paddedContainer } = useResponsiveLayout();

  const [query, setQuery] = useState("");
  const [minAmount, setMinAmount] = useState(50);
  const [maxAmount, setMaxAmount] = useState(200);
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("22:00");
  const [activeRange, setActiveRange] = useState<string>(timeRanges[1]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["Food"]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category]
    );
  };

  const handleApply = () => {
    router.back();
  };

  const handleReset = () => {
    setQuery("");
    setMinAmount(50);
    setMaxAmount(200);
    setStartTime("08:00");
    setEndTime("22:00");
    setActiveRange(timeRanges[1]);
    setSelectedCategories(["Food"]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={[styles.content, paddedContainer]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable style={styles.iconButton} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={22} color={Palette.textLight} />
          </Pressable>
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
              value={query}
              onChangeText={setQuery}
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
                style={[styles.chip, activeRange === range && styles.activeChip]}
                onPress={() => setActiveRange(range)}
              >
                <Text style={[styles.chipText, activeRange === range && styles.activeChipText]}>
                  {range}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.rangeInputs}>
            <View style={styles.rangeField}>
              <Text style={styles.rangeLabel}>Start</Text>
              <TextInput
                value={startTime}
                onChangeText={setStartTime}
                placeholder="08:00"
                style={styles.rangeInput}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.rangeField}>
              <Text style={styles.rangeLabel}>End</Text>
              <TextInput
                value={endTime}
                onChangeText={setEndTime}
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
            <Text style={styles.sliderLabel}>Min: ${minAmount.toFixed(0)}</Text>
            <Text style={styles.sliderLabel}>Max: ${maxAmount.toFixed(0)}</Text>
          </View>
          <Slider
            value={minAmount}
            minimumValue={0}
            maximumValue={maxAmount - 5}
            step={5}
            onValueChange={(value) => setMinAmount(Math.min(value, maxAmount - 5))}
            minimumTrackTintColor={Palette.primary}
            maximumTrackTintColor={Palette.borderLight}
            thumbTintColor={Palette.primary}
          />
          <Slider
            value={maxAmount}
            minimumValue={minAmount + 5}
            maximumValue={1000}
            step={5}
            onValueChange={(value) => setMaxAmount(Math.max(value, minAmount + 5))}
            minimumTrackTintColor={Palette.secondary}
            maximumTrackTintColor={Palette.borderLight}
            thumbTintColor={Palette.secondary}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Categories</Text>
          <View style={styles.categoryGrid}>
            {categories.map((category) => {
              const active = selectedCategories.includes(category);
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
    gap: 16,
  },
  iconButton: {
    height: 42,
    width: 42,
    borderRadius: 14,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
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
});
