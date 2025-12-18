import React, { JSX, useState } from "react";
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
import * as DocumentPicker from "expo-document-picker";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useProfile } from "@/hooks/use-profile";

export default function ManageProfileScreen(): JSX.Element {
  const router = useRouter();
  const { avatarUri, fullName, email, setFullName, setEmail, setAvatarUri } = useProfile();

  const [localName, setLocalName] = useState(fullName);
  const [localEmail, setLocalEmail] = useState(email);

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
        <Pressable
          style={styles.avatarWrap}
          onPress={async () => {
            try {
              const result = await DocumentPicker.getDocumentAsync({
                type: ["image/*"],
                copyToCacheDirectory: true,
                multiple: false,
              });

              if (result.canceled) {
                return;
              }

              const asset = result.assets?.[0];
              if (asset?.uri) {
                setAvatarUri(asset.uri);
              }
            } catch (e) {
              console.warn("Failed to pick profile image", e);
            }
          }}
        >
          <Image source={{ uri: avatarUri }} style={styles.avatar} />
        </Pressable>

        <View style={styles.field}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            style={styles.input}
            value={localName}
            onChangeText={setLocalName}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={localEmail}
            onChangeText={setLocalEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Phone (optional)</Text>
          <TextInput style={styles.input} placeholder="+233 24 000 0000" keyboardType="phone-pad" />
        </View>

        <Pressable
          style={styles.saveBtn}
          onPress={() => {
            setFullName(localName.trim());
            setEmail(localEmail.trim());
            router.back();
          }}
        >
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
