import React, { JSX } from "react";
import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

export default function ImportDataScreen(): JSX.Element {
  const router = useRouter();

  const handleImport = () => {
    console.log("Import started");
    Alert.alert("Import", "Imported transactions. (Placeholder)");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back}><MaterialIcons name="arrow-back" size={22} color="#1C1C1E" /></Pressable>
        <Text style={styles.title}>Import Data</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.info}>Bring in data from other apps or CSV files.</Text>

        <Pressable style={styles.btn} onPress={handleImport}>
          <MaterialIcons name="file-upload" size={18} color="#fff" />
          <Text style={styles.btnText}>Import CSV</Text>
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
  btn: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#0b6aef", padding: 12, borderRadius: 10, justifyContent: "center" },
  btnText: { color: "#fff", marginLeft: 6, fontWeight: "700" },
});
