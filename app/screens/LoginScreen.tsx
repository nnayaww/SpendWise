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
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { Palette } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginScreen(): JSX.Element {
  const router = useRouter();
  const { paddedContainer } = useResponsiveLayout();

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (key: keyof LoginForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogin = (): void => {
    if (!form.email.trim() || !form.password.trim() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    router.replace("/");
  };

  const isFormValid = form.email.trim().length > 0 && form.password.trim().length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
        keyboardVerticalOffset={40}
      >
        <ScrollView
          contentContainerStyle={[styles.container, paddedContainer]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <View style={styles.logoBox}>
              <MaterialIcons name="account-balance-wallet" size={34} color={Palette.primary} />
            </View>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Pick up where you left on tracking spend.</Text>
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
            style={[styles.primaryBtn, (!isFormValid || isSubmitting) && styles.primaryBtnDisabled]}
            onPress={handleLogin}
            disabled={!isFormValid || isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Text style={styles.primaryBtnText}>Continue</Text>
                <MaterialIcons name="arrow-forward" size={20} color="#fff" />
              </>
            )}
          </Pressable>

          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.orText}>or</Text>
            <View style={styles.line} />
          </View>

          <Pressable style={styles.googleBtn}>
            <Image
              source={{
                uri: "https://www.gstatic.com/devrel-devsite/prod/v1701ca6d17d2ea29f1430df63293626831b070a1aeefc2b66fd0d0dd2909c149/developers/images/touchicon-180.png",
              }}
              style={styles.googleIcon}
            />
            <Text style={styles.googleText}>Continue with Google</Text>
          </Pressable>

          <Text style={styles.bottomText}>
            New to SpendWise? <Text style={styles.signupText}>Create workspace</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.backgroundLight,
  },
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    padding: 24,
    gap: 20,
  },
  hero: {
    gap: 10,
  },
  logoBox: {
    height: 56,
    width: 56,
    borderRadius: 16,
    backgroundColor: "rgba(11,105,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Palette.textLight,
  },
  subtitle: {
    color: Palette.mutedLight,
  },
  googleBtn: {
    flexDirection: "row",
    gap: 12,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  googleIcon: {
    height: 22,
    width: 22,
    borderRadius: 11,
  },
  googleText: {
    fontWeight: "600",
    color: Palette.textLight,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: Palette.borderLight,
  },
  orText: {
    color: Palette.mutedLight,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontWeight: "600",
    color: Palette.textLight,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    height: 48,
    color: Palette.textLight,
  },
  forgotText: {
    color: Palette.primary,
    fontWeight: "600",
    alignSelf: "flex-end",
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 16,
    backgroundColor: Palette.primary,
    paddingVertical: 16,
  },
  primaryBtnDisabled: {
    backgroundColor: "rgba(11,105,255,0.4)",
  },
  primaryBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  bottomText: {
    textAlign: "center",
    color: Palette.mutedLight,
  },
  signupText: {
    color: Palette.primary,
    fontWeight: "600",
  },
});
