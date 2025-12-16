import React, { JSX } from "react";
import { View, Text, StyleSheet, Pressable, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { CURRENCIES, useCurrency } from "@/hooks/use-currency";

export default function CurrencySettingsScreen(): JSX.Element {
  const router = useRouter();
  const { code, setCode, currency } = useCurrency();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back}><MaterialIcons name="arrow-back" size={22} color="#1C1C1E" /></Pressable>
        <Text style={styles.title}>Currency Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.info}>
          Choose the default currency for your account. All amounts will be shown in{" "}
          <Text style={styles.infoStrong}>{currency.code}</Text>.
        </Text>

        <FlatList
          data={CURRENCIES}
          keyExtractor={(i) => i.code}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.row, code === item.code && styles.rowActive]}
              onPress={() => setCode(item.code)}
            >
              <View>
                <Text style={styles.rowTitle}>
                  {item.code} — {item.name}
                </Text>
              </View>
              {code === item.code ? <MaterialIcons name="check" size={20} color="#0b6aef" /> : null}
            </Pressable>
          )}
        />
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
  infoStrong: { fontWeight: "700", color: "#1C1C1E" },
  row: { backgroundColor: "#fff", padding: 14, borderRadius: 12, marginBottom: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowActive: { borderWidth: 1, borderColor: "#0b6aef22" },
  rowTitle: { fontWeight: "600" },
});
