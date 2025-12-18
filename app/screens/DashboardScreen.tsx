import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import { useProfile } from "@/hooks/use-profile";
import { useCurrency } from "@/hooks/use-currency";

export default function DashboardScreen() {
  const { paddedContainer, horizontalGutter } = useResponsiveLayout();
  const router = useRouter();
  const avatarSize = horizontalGutter >= 32 ? 52 : 40;
  const { avatarUri } = useProfile();
  const { format } = useCurrency();

  const [filter, setFilter] = useState<"All" | "Business" | "Personal">("All");

  const filteredExpenses = expenses.filter((expense) => {
    if (filter === "All") return true;
    return expense.type === filter;
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={[styles.container, paddedContainer]}>
      {/* Top App Bar */}
      <View style={styles.topBar}>
        <Text style={styles.topTitle}>Dashboard</Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open settings"
          onPress={() => router.push("/settings")}
          style={[styles.avatarWrapper, { height: avatarSize, width: avatarSize, borderRadius: avatarSize / 2 }]}
        >
          <Image
            source={{
              uri: avatarUri,
            }}
            style={styles.avatar}
          />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Spend This Month</Text>
          <Text style={styles.summaryValue}>{format(1204.5)}</Text>
        </View>

        {/* Filter Chips */}
        <View style={styles.filterRow}>
          <Pressable
            style={[styles.chip, filter === "All" && styles.activeChip]}
            onPress={() => setFilter("All")}
          >
            <Text style={filter === "All" ? styles.activeChipText : styles.chipText}>All</Text>
          </Pressable>

          <Pressable
            style={[styles.chip, filter === "Business" && styles.activeChip]}
            onPress={() => setFilter("Business")}
          >
            <Text style={filter === "Business" ? styles.activeChipText : styles.chipText}>
              Business
            </Text>
          </Pressable>

          <Pressable
            style={[styles.chip, filter === "Personal" && styles.activeChip]}
            onPress={() => setFilter("Personal")}
          >
            <Text style={filter === "Personal" ? styles.activeChipText : styles.chipText}>
              Personal
            </Text>
          </Pressable>
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>Recent Expenses</Text>

        {/* Expense List */}
        <View style={styles.list}>
          {filteredExpenses.map((item, index) => (
            <View key={index} style={styles.item}>
              <View style={styles.itemLeft}>
                <Image source={{ uri: item.image }} style={styles.itemImage} />

                <View>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Text style={styles.itemSub}>{item.sub}</Text>
                </View>
              </View>

              <Text style={styles.itemAmount}>-{format(item.amount)}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Floating Button */}
      <Pressable
        style={[styles.fab, { right: horizontalGutter }]}
        accessibilityRole="button"
        accessibilityLabel="Add new expense"
        onPress={() => router.push("/screens/ScanReceiptScreen")}
      >
        <MaterialIcons name="add" size={28} color="#fff" />
      </Pressable>
      </View>
    </SafeAreaView>
  );
}

const expenses = [
  {
    title: "Starbucks",
    sub: "Food & Drink • Oct 26",
    amount: 5.75,
    type: "Personal" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-GxQvmmCpUgBT_XyQCBTX_pKmIzkIbGQ5K-vLf3B1cFZeP1J_PfNfYEVza30Hv9S1TR2Z1iyrH9RTtqgB3GAXOq4EcfA0fzsJvQTJH00svH9f8e3EOdbBs3ePL27F8L8g7UuyLo6CVx1QsANCKIs9HPeKCPJtaMWW1rOB4kmR4_HdyV2k57f5_oaHXgi58NRF386pjBOiiKwx60qO-D4QTGYEeHWwSSKQnfwjbU2G4IHXx_2QFoZa4-CdnmbF8gPqMX4o-nXq1gs",
  },
  {
    title: "Amazon.com",
    sub: "Shopping • Oct 25",
    amount: 42.99,
    type: "Business" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7inu0uOQWwPrBkEI4t9tDd3bRVyOMf2otSac1Fiir4afCqMa5v0v3xaxnkyIlyGMqDikVa7miMlLV3psYxbwEKEWzwO301QPRk6v68go9CaAQsdAnq7pFhKgUGNXA4auxKFtBAmVoAptI2fDeyqob8OYqqsE-0FAL-TlAJ55KxLHjYttlRwEL-_T_5gWb53XWjSSgDO7DNhjUUJCnX2mLYQ2L3QonAscSB0XtgdZ12EhZFw1spBywBvO4iuymZcjxjxLL1sRtWC0",
  },
  {
    title: "Shell Gas",
    sub: "Transportation • Oct 24",
    amount: 55.12,
    type: "Business" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBrn38rrkDJBNfZ28wZxzHAdMHyzi_ur6Y2MEIbV98ibDWbUH5SMaiywAyes9emC1S9D1COycvCW-G0JAVBu6vTKpXlskb0HDr23Rwna4fktbvj61kSLSI9212orXP73BrRhV8k-oxrKas05o5x9la8W9EzP7J7YEj_HcvEuFpj97BaW6VUdLs3q3FLOCtczVUo3c0rNKRSmC-ooly_HsyLmG2rXMycoNlA7G4RNG-Gna4pYsYKIdPtno_Lv2ehUKkbdFlMuzoJtCE",
  },
  {
    title: "Apple",
    sub: "Subscriptions • Oct 22",
    amount: 9.99,
    type: "Personal" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBWPXLtiwTGQC4_cMArxFSIdEqfwm2LHoMXm0mnE3X-7QwlGaHO_Mbm0gfzqD3f1QL-eamvgqIYAQDEpr5sPLIFWw8nMbEzfZ7imKy8ys9Xc4s7gLmg-jPzgH6qz06XJwdI25UeG4yugiD0TApI82Qocdw9wvpV2bFU1yMgugkDrFErL5ZjzPSY4mVN_0ROtkKg-QPu_F74iTa7JUUhZmRXVYWIxbB8fI-S7HSyoVWyx5zJXir_wM8MpP5j99wQUgKaEcbTPVb4Rw",
  },
];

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
    shadowOpacity: 0.05,
    shadowRadius: 4,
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
    shadowOpacity: 0.05,
    shadowRadius: 4,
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
    fontSize: 14,
    color: "#fff",
    fontWeight: "500",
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
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },

  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  itemImage: {
    height: 48,
    width: 48,
    borderRadius: 8,
  },

  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  itemSub: {
    color: "#718096",
    fontSize: 13,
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
    borderRadius: 28,
    backgroundColor: "#0B69FF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
});
