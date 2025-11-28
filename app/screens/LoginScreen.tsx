import React, { JSX, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Image,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginScreen(): JSX.Element {
  const router = useRouter();

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const handleChange = (key: keyof LoginForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogin = (): void => {
    console.log("Login pressed", form);
    router.push("/screens/HomeScreen");
  };

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        {/* Logo */}
        <View style={styles.logoBox}>
          <MaterialIcons name="account-balance-wallet" size={40} color="#0B69FF" />
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Track your expenses effortlessly</Text>
        </View>

        {/* Google Login */}
        <Pressable style={styles.googleBtn}>
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3dOGTvYtiqQ9jYzQSsFKaHYl-c8iRHVcTU0mAVlFY-QSionfsGF9GqAvIeoT_QoCCLc5dvFfKb6sC84c2TfjlZH-xacyR61GZ9JwLVUycJLAhoHPzsfpOR85kxzZkaQNl0wD2WhPE4zZvJYd5oDNBKcblgPd8V60CaaLxVE-LvS5nPx2afjqtRcAMSwXVMxSfJ8CB_l5mEoDa4R7tKPc9gbVUR-L9OMJIedwrtEpgJ7PXRH_6dyEVqzB686ksim8p4fqv-CF5gXQ",
            }}
            style={styles.googleIcon}
          />
          <Text style={styles.googleText}>Sign in with Google</Text>
        </Pressable>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.orText}>or</Text>
          <View style={styles.line} />
        </View>

        {/* Email */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email</Text>

          <TextInput
            value={form.email}
            onChangeText={(t) => handleChange("email", t)}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            placeholderTextColor="#60728a"
          />
        </View>

        {/* Password */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Password</Text>

          <TextInput
            value={form.password}
            onChangeText={(t) => handleChange("password", t)}
            placeholder="Enter your password"
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#60728a"
          />
        </View>

        {/* Login Button */}
        <Pressable style={styles.continueBtn} onPress={handleLogin}>
          <Text style={styles.continueText}>Continue</Text>
        </Pressable>

        {/* Signup Link */}
        <Text style={styles.bottomText}>
          Don’t have an account?{" "}
          <Text
            style={styles.signupText}
            // onPress={() => router.push("/signup")}
          >
            Sign Up
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7f8",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },

  inner: {
    width: "100%",
    maxWidth: 380,
    alignItems: "center",
    gap: 24,
  },

  logoBox: {
    height: 64,
    width: 64,
    backgroundColor: "rgba(11,105,255,0.1)",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    alignItems: "center",
    gap: 4,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A202C",
  },

  subtitle: {
    fontSize: 16,
    color: "#60728a",
  },

  googleBtn: {
    flexDirection: "row",
    backgroundColor: "#fff",
    width: "100%",
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dbdfe6",
    gap: 12,
  },

  googleIcon: {
    height: 24,
    width: 24,
  },

  googleText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A202C",
  },

  divider: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    gap: 16,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#dbdfe6",
  },

  orText: {
    fontSize: 14,
    color: "#60728a",
  },

  inputGroup: {
    width: "100%",
    gap: 6,
  },

  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1A202C",
  },

  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#dbdfe6",
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    fontSize: 16,
    color: "#1A202C",
  },

  continueBtn: {
    width: "100%",
    height: 48,
    backgroundColor: "#0B69FF",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  continueText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  bottomText: {
    fontSize: 14,
    color: "#60728a",
  },

  signupText: {
    color: "#0B69FF",
    fontWeight: "600",
  },
});
