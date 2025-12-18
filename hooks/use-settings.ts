import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as LocalAuthentication from "expo-local-authentication";
import * as SecureStore from "expo-secure-store";

type SettingsContextValue = {
  biometricEnabled: boolean;
  biometricSupported: boolean | null;
  toggleBiometric: () => Promise<void>;
};

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

const BIOMETRIC_KEY = "spendwise_biometric_enabled";

export const SettingsProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [biometricSupported, setBiometricSupported] = useState<boolean | null>(null);

  // Load persisted biometric toggle and device capability
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const [hardware, enrolled, stored] = await Promise.all([
          LocalAuthentication.hasHardwareAsync(),
          LocalAuthentication.isEnrolledAsync(),
          SecureStore.getItemAsync(BIOMETRIC_KEY),
        ]);

        setBiometricSupported(hardware && enrolled);
        if (stored === "true") {
          setBiometricEnabled(true);
        }
      } catch (e) {
        console.warn("Failed to bootstrap settings", e);
        setBiometricSupported(false);
      }
    };

    bootstrap();
  }, []);

  const toggleBiometric = async () => {
    if (!biometricSupported) {
      return;
    }

    if (!biometricEnabled) {
      // Turning on – ask user to authenticate first
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Enable biometric lock",
        fallbackLabel: "Use device PIN",
      });

      if (!result.success) {
        return;
      }

      setBiometricEnabled(true);
      await SecureStore.setItemAsync(BIOMETRIC_KEY, "true");
    } else {
      // Turning off – just flip and clear store
      setBiometricEnabled(false);
      await SecureStore.deleteItemAsync(BIOMETRIC_KEY);
    }
  };

  const value = useMemo<SettingsContextValue>(
    () => ({
      biometricEnabled,
      biometricSupported,
      toggleBiometric,
    }),
    [biometricEnabled, biometricSupported]
  );

  return React.createElement(SettingsContext.Provider, { value }, children);
};

export const useSettings = (): SettingsContextValue => {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return ctx;
};

