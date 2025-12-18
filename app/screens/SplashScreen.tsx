import React, { useEffect } from "react";
import { View, Text, StyleSheet, Pressable, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { Palette } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import { useProfile } from "@/hooks/use-profile";

export default function SplashScreen() {
  const router = useRouter();
  const { paddedContainer } = useResponsiveLayout();
  const { authToken } = useProfile();

  // If we already have a stored auth token, go straight to the app.
  useEffect(() => {
    if (authToken) {
      router.replace("/");
      return;
    }

    const timer = setTimeout(() => {
      // Preload login after the splash is visible for a moment
      router.prefetch("/screens/LoginScreen");
    }, 400);

    return () => clearTimeout(timer);
  }, [authToken, router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.content, paddedContainer]}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.logoShell}>
            <View style={styles.logoCircle}>
              <MaterialIcons name="account-balance-wallet" size={40} color={Palette.primary} />
            </View>
            <Text style={styles.appName}>SpendWise</Text>
            <Text style={styles.kicker}>Money, but organized</Text>
          </View>

          <View style={styles.textBlock}>
            <Text style={styles.title}>Welcome to SpendWise</Text>
            <Text style={styles.subtitle}>
              Track budgets, scan receipts, and stay on top of every cedi in one clean workspace.
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Pressable
            style={styles.primaryBtn}
            onPress={() => router.replace("/screens/LoginScreen")}
          >
            <Text style={styles.primaryBtnText}>Get started</Text>
            <MaterialIcons name="arrow-forward" size={20} color="#0B69FF" />
          </Pressable>

          <Pressable
            style={styles.secondaryBtn}
            onPress={() => router.replace("/")}
          >
            <Text style={styles.secondaryText}>Preview dashboard</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  content: {
    flex: 1,
    paddingVertical: 32,
    justifyContent: "center",
  },
  hero: {
    gap: 24,
    alignItems: "center",
  },
  logoShell: {
    alignSelf: "center",
    alignItems: "center",
  },
  logoCircle: {
    height: 76,
    width: 76,
    borderRadius: 999,
    backgroundColor: "rgba(11,105,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  appName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
  },
  textBlock: {
    gap: 8,
    marginTop: 8,
    alignItems: "center",
  },
  kicker: {
    marginTop: 8,
    fontSize: 11,
    letterSpacing: 0.6,
    color: "#6b7280",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: 15,
    color: "#4b5563",
    lineHeight: 22,
    textAlign: "center",
  },
  actions: {
    gap: 12,
    marginTop: 32,
    alignItems: "center",
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 18,
  },
  primaryBtnText: {
    color: "#0B69FF",
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryBtn: {
    alignItems: "center",
    paddingVertical: 6,
  },
  secondaryText: {
    color: "rgba(148,163,184,1)",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
