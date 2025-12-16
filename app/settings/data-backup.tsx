import React, { JSX } from "react";
import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

export default function DataBackupScreen(): JSX.Element {
  const router = useRouter();

  const handleBackup = () => {
    // placeholder: hook to your backup logic
    console.log("Starting backup...");
    Alert.alert("Backup", "Backup started. (Placeholder)");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back}><MaterialIcons name="arrow-back" size={22} color="#1C1C1E" /></Pressable>
        <Text style={styles.title}>Data Backup</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.info}>Back up your data to the cloud so you never lose your records.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Last backup</Text>
          <Text style={styles.cardSub}>Yesterday • 02:14 PM</Text>

          <Pressable style={styles.primary} onPress={handleBackup}>
            <Text style={styles.primaryText}>Back up now</Text>
          </Pressable>
        </View>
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
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, elevation: 1 },
  cardTitle: { fontWeight: "700", marginBottom: 4 },
  cardSub: { color: "#8A8A8E", marginBottom: 12 },
  primary: { backgroundColor: "#0b6aef", paddingVertical: 12, borderRadius: 10 },
  primaryText: { color: "#fff", textAlign: "center", fontWeight: "700" },
});
