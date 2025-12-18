import React, { JSX, useState } from "react";
import {
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ScrollView,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { Palette } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import { useProfile } from "@/hooks/use-profile";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginScreen(): JSX.Element {
  const router = useRouter();
  const { paddedContainer, width } = useResponsiveLayout();
  const isCompact = width < 640;
  const { applyAuthSession } = useProfile();

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (key: keyof LoginForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogin = async (): Promise<void> => {
    if (!form.email.trim() || !form.password.trim() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(
        "https://receipt-management-latest.onrender.com/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: form.email.trim(),
            password: form.password,
          }),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          (data && (data.error || data.message)) || "Unable to sign in. Please try again.";
        throw new Error(message);
      }

      if (!data?.user || !data?.token) {
        throw new Error("Unexpected response from server.");
      }

      applyAuthSession(
        {
          id: data.user.id,
          name: data.user.name,
          email: data.user.email,
        },
        data.token
      );

      router.replace("/");
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Something went wrong. Please try again.";
      Alert.alert("Login failed", message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
        keyboardVerticalOffset={40}
      >
        <ScrollView contentContainerStyle={[styles.container, paddedContainer]}>
          <View style={styles.gradientBg} />

          <View style={[styles.card, !isCompact && styles.cardWide]}>
            <View style={styles.brandRow}>
              <View style={styles.logoBox}>
                <MaterialIcons name="account-balance-wallet" size={30} color={Palette.primary} />
              </View>
              <View>
                <Text style={styles.appName}>SpendWise</Text>
                <Text style={styles.appTagline}>Smart tracking for everyday spend</Text>
              </View>
            </View>

            <View style={styles.hero}>
              <Text style={styles.title}>Welcome back</Text>
              <Text style={styles.subtitle}>
                Sign in to pick up where you left off and keep your receipts in sync.
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <View style={styles.inputWrapper}>
                <MaterialIcons name="mail" size={20} color={Palette.mutedLight} />
                <TextInput
                  value={form.email}
                  onChangeText={(t) => handleChange("email", t)}
                  placeholder="you@company.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                  placeholderTextColor={Palette.mutedLight}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.inputWrapper}>
                <MaterialIcons name="lock" size={20} color={Palette.mutedLight} />
                <TextInput
                  value={form.password}
                  onChangeText={(t) => handleChange("password", t)}
                  placeholder="••••••••"
                  secureTextEntry
                  style={styles.input}
                  placeholderTextColor={Palette.mutedLight}
                />
              </View>
              <Pressable>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </Pressable>
            </View>

            <Pressable
              style={[styles.primaryBtn, (isSubmitting || !form.email || !form.password) && styles.primaryBtnDisabled]}
              onPress={handleLogin}
              disabled={isSubmitting || !form.email || !form.password}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.primaryBtnText}>Sign in</Text>
              )}
            </Pressable>

            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.orText}>or continue with</Text>
              <View style={styles.line} />
            </View>

            <Pressable style={styles.googleBtn}>
              <Image
                source={{
                  uri: "https://www.gstatic.com/devrel-devsite/prod/v1701ca6d17d2ea29f1430df63293626831b070a1aeefc2b66fd0d0dd2909c149/developers/images/touchicon-180.png",
                }}
                style={styles.googleIcon}
              />
              <Text style={styles.googleText}>Google</Text>
            </Pressable>

            <Text style={styles.bottomText}>
              New to SpendWise?{" "}
              <Text
                style={styles.signupText}
                onPress={() => router.push("/screens/SignupScreen")}
              >
                Create account
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingVertical: 32,
    justifyContent: "center",
  },
  gradientBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#ffffff",
  },
  card: {
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 16,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "rgba(15,23,42,0.08)",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    gap: 20,
  },
  cardWide: {
    alignSelf: "center",
    width: "92%",
    maxWidth: 520,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  appName: {
    color: "#0f172a",
    fontWeight: "700",
    fontSize: 18,
  },
  appTagline: {
    color: "#6b7280",
    fontSize: 12,
  },
  hero: {
    gap: 8,
  },
  logoBox: {
    height: 46,
    width: 46,
    borderRadius: 16,
    backgroundColor: "rgba(14,165,233,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#0f172a",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: 14,
  },
  googleBtn: {
    flexDirection: "row",
    gap: 12,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#ffffff",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(15,23,42,0.08)",
  },
  googleIcon: {
    height: 20,
    width: 20,
    borderRadius: 10,
  },
  googleText: {
    fontWeight: "600",
    color: "#0f172a",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(148,163,184,0.4)",
  },
  orText: {
    color: "#9ca3af",
    fontSize: 12,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontWeight: "600",
    color: "#0f172a",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.55)",
    paddingHorizontal: 14,
    backgroundColor: "#f9fafb",
  },
  input: {
    flex: 1,
    height: 48,
    color: "#0f172a",
  },
  forgotText: {
    color: "#0ea5e9",
    fontWeight: "600",
    alignSelf: "flex-end",
    fontSize: 13,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 16,
    backgroundColor: "#0ea5e9",
    paddingVertical: 16,
  },
  primaryBtnDisabled: {
    backgroundColor: "rgba(14,165,233,0.4)",
  },
  primaryBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  bottomText: {
    textAlign: "center",
    color: "#9ca3af",
    marginTop: 8,
  },
  signupText: {
    color: "#38bdf8",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
