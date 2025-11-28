import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons"; // for the wallet icon

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoBox}>
        <MaterialIcons name="account-balance-wallet" size={56} color="#fff" />
      </View>

      {/* Title */}
      <Text style={styles.title}>SpendWise</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>Smart Expense Tracking</Text>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <View style={styles.progressFill} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  logoBox: {
    height: 96,
    width: 96,
    backgroundColor: "#0D69FF",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    elevation: 6,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#111418",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 4,
  },

  progressContainer: {
    width: "80%",
    position: "absolute",
    bottom: 50,
  },

  progressBackground: {
    width: "100%",
    height: 8,
    backgroundColor: "rgba(13,105,255,0.2)",
    borderRadius: 50,
  },

  progressFill: {
    width: "35%", // you can animate this later
    height: 8,
    backgroundColor: "#FF8A00",
    borderRadius: 50,
  },
});
