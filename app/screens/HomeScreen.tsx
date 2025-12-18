import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";

import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import { useCurrency } from "@/hooks/use-currency";
import { useProfile } from "@/hooks/use-profile";
import { useAppPalette } from "@/hooks/use-theme-color";
import { useExpenses } from "@/hooks/use-expenses";

export default function HomeScreen() {
  const { paddedContainer, horizontalGutter } = useResponsiveLayout();
  const { format } = useCurrency();
  const { avatarUri } = useProfile();
  const colors = useAppPalette();
  const { filteredExpenses } = useExpenses();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={["top"]}>
      <View style={[styles.container, paddedContainer, { backgroundColor: colors.background }]}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={[styles.topTitle, { color: colors.text }]}>Dashboard</Text>

        <Pressable style={styles.avatarWrapper}>
          <Image
            source={{ uri: avatarUri }}
            style={styles.avatar}
          />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.summaryLabel, { color: colors.muted }]}>Total Spend This Month</Text>
          <Text style={[styles.summaryValue, { color: colors.text }]}>{format(1204.5)}</Text>
        </View>

        {/* Filter Chips */}
        <View style={styles.filterRow}>
          <Pressable
            style={[
              styles.chip,
              { backgroundColor: colors.card },
              styles.activeChip,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={styles.activeChipText}>All</Text>
          </Pressable>

          <Pressable style={[styles.chip, { backgroundColor: colors.card }]}>
            <Text style={[styles.chipText, { color: colors.text }]}>Business</Text>
          </Pressable>

          <Pressable style={[styles.chip, { backgroundColor: colors.card }]}>
            <Text style={[styles.chipText, { color: colors.text }]}>Personal</Text>
          </Pressable>
        </View>

        {/* Section Title */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Expenses</Text>

        {/* Expenses List */}
        <View style={styles.list}>
          {filteredExpenses.map((item) => (
            <View
              key={item.id}
              style={[
                styles.item,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View style={styles.itemLeft}>
                <View style={styles.imageBox}>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.itemImage}
                  />
                </View>

                <View>
                  <Text style={[styles.itemTitle, { color: colors.text }]}>{item.title}</Text>
                  <Text style={[styles.itemSub, { color: colors.muted }]}>{item.sub}</Text>
                </View>
              </View>

              <Text style={[styles.itemAmount, { color: colors.text }]}>
                -{format(item.amount)}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <Pressable
        style={[
          styles.fab,
          { right: horizontalGutter, backgroundColor: colors.secondary },
        ]}
      >
        <MaterialIcons name="add" size={28} color="#fff" />
      </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 16,
    paddingBottom: 8,
  },

  topTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A202C",
  },

  avatarWrapper: {
    height: 40,
    width: 40,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#fff",
  },

  avatar: {
    height: "100%",
    width: "100%",
  },

  summaryCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },

  summaryLabel: {
    color: "#718096",
    fontSize: 14,
  },

  summaryValue: {
    fontSize: 36,
    fontWeight: "bold",
    marginTop: 4,
  },

  filterRow: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
    marginBottom: 20,
  },

  chip: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },

  chipText: {
    fontSize: 14,
    color: "#1A202C",
    fontWeight: "500",
  },

  activeChip: {
    backgroundColor: "#0B69FF",
  },

  activeChipText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1A202C",
  },

  list: {
    gap: 12,
  },

  item: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "space-between",
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },

  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  imageBox: {
    height: 48,
    width: 48,
    borderRadius: 8,
    overflow: "hidden",
  },

  itemImage: {
    height: "100%",
    width: "100%",
  },

  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  itemSub: {
    fontSize: 13,
    color: "#718096",
  },

  itemAmount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A202C",
  },

  fab: {
    position: "absolute",
    bottom: 26,
    height: 56,
    width: 56,
    borderRadius: 16,
    backgroundColor: "#FF8A00",
    justifyContent: "center",
    alignItems: "center",
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
});
