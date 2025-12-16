import React, { useEffect } from "react";
import { View, Text, StyleSheet, Pressable, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { Palette } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";

const metrics = [
  { label: "Active budgets", value: "5" },
  { label: "Receipts synced", value: "128" },
  { label: "Teams", value: "3" },
];

export default function SplashScreen() {
  const router = useRouter();
  const { paddedContainer } = useResponsiveLayout();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Preload login after the splash is visible for a moment
      router.prefetch("/screens/LoginScreen");
    }, 400);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.content, paddedContainer]}>
        <View style={styles.logoBox}>
          <MaterialIcons name="account-balance-wallet" size={48} color="#fff" />
        </View>

        <Text style={styles.title}>SpendWise</Text>
        <Text style={styles.subtitle}>Modern expense operations for growing teams</Text>

        <View style={styles.metricsRow}>
          {metrics.map((metric) => (
            <View key={metric.label} style={styles.metricCard}>
              <Text style={styles.metricValue}>{metric.value}</Text>
              <Text style={styles.metricLabel}>{metric.label}</Text>
            </View>
          ))}
        </View>

        <Pressable style={styles.primaryBtn} onPress={() => router.replace("/screens/LoginScreen")}
        >
          <Text style={styles.primaryBtnText}>Get started</Text>
          <MaterialIcons name="arrow-forward" size={20} color="#fff" />
        </Pressable>

        <Pressable style={styles.secondaryBtn} onPress={() => router.replace("/")}
        >
          <Text style={styles.secondaryText}>Preview dashboard</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.primary,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 24,
  },
  logoBox: {
    height: 90,
    width: 90,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  title: {
    fontSize: 38,
    fontWeight: "700",
    color: "#fff",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "rgba(255,255,255,0.85)",
    lineHeight: 22,
  },
  metricsRow: {
    flexDirection: "row",
    gap: 12,
  },
  metricCard: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
  },
  metricValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
  },
  metricLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "rgba(255,255,255,0.7)",
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
    marginTop: 12,
  },
  primaryBtnText: {
    color: Palette.primary,
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  secondaryText: {
    color: "rgba(255,255,255,0.9)",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
