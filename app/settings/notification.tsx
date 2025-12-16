import React, { JSX } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

/**
 * This screen is a lightweight bridge to the main notifications screen.
 * It reuses the Notifications screen you already have or navigates to it.
 */

export default function SettingsNotificationsScreen(): JSX.Element {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={22} color="#1C1C1E" />
        </Pressable>
        <Text style={styles.title}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.info}>Manage how you receive notifications.</Text>

        <Pressable style={styles.card} onPress={() => router.push("/screens/Notification")}>
          <View style={styles.cardLeft}>
            <MaterialIcons name="notifications" size={22} color="#0B69FF" />
            <Text style={styles.cardTitle}>Open Notifications Page</Text>
          </View>
          <MaterialIcons name="chevron-right" size={20} color="#8A8A8E" />
        </Pressable>

        <Pressable style={styles.card} onPress={() => console.log("Toggle email preferences")}>
          <View style={styles.cardLeft}>
            <MaterialIcons name="email" size={22} color="#0B69FF" />
            <Text style={styles.cardTitle}>Email Preferences</Text>
          </View>
          <MaterialIcons name="chevron-right" size={20} color="#8A8A8E" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7f8" },
  header: { flexDirection: "row", alignItems: "center", padding: 14 },
  back: { height: 40, width: 40, justifyContent: "center", alignItems: "center" },
  title: { flex: 1, textAlign: "center", fontWeight: "700", fontSize: 18 },
  content: { padding: 16 },
  info: { color: "#60728a", marginBottom: 12 },
  card: { backgroundColor: "#fff", padding: 14, borderRadius: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  cardLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  cardTitle: { marginLeft: 6, fontWeight: "600" },
});
