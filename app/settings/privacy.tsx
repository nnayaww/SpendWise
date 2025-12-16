import React, { JSX } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

export default function PrivacyScreen(): JSX.Element {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={22} color="#1C1C1E" />
        </Pressable>
        <Text style={styles.title}>Privacy Policy</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.paragraph}>
          This is a placeholder for your privacy policy. You should include how user data is collected, stored, shared, and retained.
        </Text>

        <Text style={styles.paragraph}>
          - Data collected: transactions, categories, preferences.{"\n"}
          - Shared with third parties only when necessary (payment processors) .{"\n"}
          - You can delete your data from the account settings.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7f8" },
  header: { flexDirection: "row", alignItems: "center", padding: 14 },
  back: { height: 40, width: 40, justifyContent: "center", alignItems: "center" },
  title: { flex: 1, textAlign: "center", fontWeight: "700", fontSize: 18 },
  content: { padding: 16 },
  paragraph: { marginBottom: 12, color: "#333", lineHeight: 20 },
});
