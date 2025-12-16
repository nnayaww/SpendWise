import React, { JSX } from "react";
import { View, Text, StyleSheet, Pressable, Linking } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

export default function HelpScreen(): JSX.Element {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={22} color="#1C1C1E" />
        </Pressable>
        <Text style={styles.title}>Help & Support</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.info}>Need help? Try the resources below.</Text>

        <Pressable style={styles.row} onPress={() => Linking.openURL("mailto:support@yourapp.com")}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <MaterialIcons name="email" size={22} color="#0b6aef" />
            <Text style={styles.rowTitle}>Contact support</Text>
          </View>
          <MaterialIcons name="chevron-right" size={20} color="#8A8A8E" />
        </Pressable>

        <Pressable style={styles.row} onPress={() => Linking.openURL("https://yourapp.help.center")}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <MaterialIcons name="help" size={22} color="#0b6aef" />
            <Text style={styles.rowTitle}>Help center</Text>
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
  row: { backgroundColor: "#fff", padding: 14, borderRadius: 12, marginBottom: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  rowTitle: { fontWeight: "600" },
});
