import React, { JSX, useState } from "react";
import {
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ScrollView,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import { useProfile } from "@/hooks/use-profile";

interface SignupForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function SignupScreen(): JSX.Element {
  const router = useRouter();
  const { paddedContainer, width } = useResponsiveLayout();
  const isCompact = width < 640;
  const { applyAuthSession } = useProfile();

  const [form, setForm] = useState<SignupForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleChange = (key: keyof SignupForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const passwordsMatch =
    form.password.trim().length > 0 &&
    form.confirmPassword.trim().length > 0 &&
    form.password === form.confirmPassword;

  const isFormValid =
    form.name.trim().length > 0 &&
    form.email.trim().length > 0 &&
    passwordsMatch &&
    !isSubmitting;

  const handleSignup = async (): Promise<void> => {
    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);
    setErrorText(null);
    try {
      // Add a manual timeout so the UI does not spin forever
      const request = fetch("https://receipt-management-latest.onrender.com/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          // Many backends expect this field; harmless if ignored.
          password_confirmation: form.confirmPassword,
        }),
      });

      const response = await Promise.race([
        request,
        new Promise<Response>((_, reject) =>
          setTimeout(() => reject(new Error("Request timed out. Please try again.")), 15000)
        ),
      ]);

      const data = await (response as Response).json().catch(() => null);

      if (!(response as Response).ok) {
        const message =
          (data && (data.error || data.message)) || "Unable to create your account.";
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
      setErrorText(message);
      Alert.alert("Sign up failed", message);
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
            <Pressable style={styles.backRow} onPress={() => router.back()}>
              <MaterialIcons name="arrow-back" size={20} color="#9ca3af" />
              <Text style={styles.backText}>Back to sign in</Text>
            </Pressable>

            <View style={styles.hero}>
              <Text style={styles.title}>Create your account</Text>
              <Text style={styles.subtitle}>
                Set up SpendWise in a few taps and start organizing your expenses with clarity.
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full name</Text>
              <View style={styles.inputWrapper}>
                <MaterialIcons name="person" size={20} color="#9ca3af" />
                <TextInput
                  value={form.name}
                  onChangeText={(t) => handleChange("name", t)}
                  placeholder="Alex Doe"
                  autoCapitalize="words"
                  style={styles.input}
                  placeholderTextColor="#6b7280"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <View style={styles.inputWrapper}>
                <MaterialIcons name="mail" size={20} color="#9ca3af" />
                <TextInput
                  value={form.email}
                  onChangeText={(t) => handleChange("email", t)}
                  placeholder="you@company.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                  placeholderTextColor="#6b7280"
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, styles.rowItem]}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.inputWrapper}>
                  <MaterialIcons name="lock" size={20} color="#9ca3af" />
                  <TextInput
                    value={form.password}
                    onChangeText={(t) => handleChange("password", t)}
                    placeholder="••••••••"
                    secureTextEntry
                    style={styles.input}
                    placeholderTextColor="#6b7280"
                  />
                </View>
              </View>

              <View style={[styles.inputGroup, styles.rowItem]}>
                <Text style={styles.inputLabel}>Confirm</Text>
                <View style={styles.inputWrapper}>
                  <MaterialIcons name="lock-outline" size={20} color="#9ca3af" />
                  <TextInput
                    value={form.confirmPassword}
                    onChangeText={(t) => handleChange("confirmPassword", t)}
                    placeholder="••••••••"
                    secureTextEntry
                    style={styles.input}
                    placeholderTextColor="#6b7280"
                  />
                </View>
              </View>
            </View>

            {!passwordsMatch && form.confirmPassword.length > 0 && (
              <Text style={styles.errorText}>Passwords don&apos;t match.</Text>
            )}

            <View style={styles.helperRow}>
              <MaterialIcons name="shield" size={16} color="#38bdf8" />
              <Text style={styles.helperText}>
                By continuing, you agree to our Terms of Use and Privacy Policy.
              </Text>
            </View>

            {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

            <Pressable
              style={[
                styles.primaryBtn,
                (!isFormValid || isSubmitting) && styles.primaryBtnDisabled,
              ]}
              onPress={handleSignup}
              disabled={!isFormValid || isSubmitting}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Text style={styles.primaryBtnText}>Create account</Text>
                  <MaterialIcons name="arrow-forward" size={20} color="#fff" />
                </>
              )}
            </Pressable>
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
    gap: 18,
  },
  cardWide: {
    alignSelf: "center",
    width: "92%",
    maxWidth: 520,
  },
  backRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  backText: {
    color: "#6b7280",
    fontSize: 13,
  },
  hero: {
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: 14,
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
  row: {
    flexDirection: "row",
    gap: 12,
  },
  rowItem: {
    flex: 1,
  },
  helperRow: {
    flexDirection: "row",
    gap: 6,
    alignItems: "flex-start",
  },
  helperText: {
    flex: 1,
    color: "#6b7280",
    fontSize: 12,
  },
  errorText: {
    color: "#f97373",
    fontSize: 12,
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
});

