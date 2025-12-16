import React, { JSX } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

export default function ManageProfileScreen(): JSX.Element {
  const router = useRouter();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={22} color="#1C1C1E" />
        </Pressable>
        <Text style={styles.title}>Manage Profile</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarWrap}>
          <Image
            source={{
              uri:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuCfyLUIwDoDxa2ASRSOkOV1Lbb4dR1C41-MiEG72juefizJEXMz-n9m36MswSH0WyNq-u-WjsBcN5GVVln4RTmpaqUgBoS_A_HLEBg2PNnSMQM5XuFO_e2FFdka-SHaNORMSlOR4Yc1mSJflYAG93IXjCEks_D57r7jfA7A4WfcGP8lyRaY_ZfJuVf10JpE-vItAn4hCt9FVMTntiik536VMrL4HJBAK3RDxtsmJac8q4Aw-esXyyd0xkXJPBFiEdBXf3lBcWjidJ4",
            }}
            style={styles.avatar}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Full name</Text>
          <TextInput style={styles.input} defaultValue="Alex Morgan" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} defaultValue="alex.morgan@email.com" keyboardType="email-address" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Phone (optional)</Text>
          <TextInput style={styles.input} placeholder="+233 24 000 0000" keyboardType="phone-pad" />
        </View>

        <Pressable style={styles.saveBtn} onPress={() => console.log("Save profile")}>
          <Text style={styles.saveText}>Save changes</Text>
        </Pressable>

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7f8" },
  header: { flexDirection: "row", alignItems: "center", padding: 14 },
  backBtn: { height: 40, width: 40, justifyContent: "center", alignItems: "center" },
  title: { flex: 1, textAlign: "center", fontWeight: "700", fontSize: 18 },
  spacer: { width: 40 },
  content: { padding: 16 },
  avatarWrap: { alignItems: "center", marginBottom: 20 },
  avatar: { width: 96, height: 96, borderRadius: 999, backgroundColor: "#eee" },
  field: { marginBottom: 14 },
  label: { fontSize: 13, color: "#8A8A8E", marginBottom: 6 },
  input: { height: 48, backgroundColor: "#fff", borderRadius: 10, paddingHorizontal: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: "#E0E0E0" },
  saveBtn: { marginTop: 10, backgroundColor: "#0b6aef", paddingVertical: 14, borderRadius: 12 },
  saveText: { color: "#fff", textAlign: "center", fontWeight: "700" },
});
