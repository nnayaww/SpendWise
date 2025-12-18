import React, { JSX } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  ImageBackground,
  Switch,
  Alert,
} from "react-native";
import { Href, useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useProfile } from "@/hooks/use-profile";
import { useSettings } from "@/hooks/use-settings";

export default function SettingsScreen(): JSX.Element {
  const router = useRouter();
  const { avatarUri, fullName, email, clearAuthSession } = useProfile();
  const { biometricEnabled, biometricSupported, toggleBiometric } = useSettings();

  const goTo = (path: Href): void => {
    router.push(path);
  };

  return (
    <View style={styles.container}>
      {/* Top App Bar */}
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={22} color="#1C1C1E" />
        </Pressable>

        <Text style={styles.headerTitle}>Settings</Text>

        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Header */}
        <Pressable
          style={styles.profileCard}
          onPress={() => goTo("/settings/manage-profile")}
        >
          <ImageBackground
            source={{ uri: avatarUri }}
            style={styles.avatar}
            imageStyle={{ borderRadius: 999 }}
          />

          <View style={styles.profileTextWrap}>
            <Text style={styles.profileName}>{fullName}</Text>
            <Text style={styles.profileEmail}>{email || "Tap to manage your details"}</Text>
          </View>

          <MaterialIcons
            name="chevron-right"
            size={22}
            color="#8A8A8E"
            style={{ marginLeft: "auto" }}
          />
        </Pressable>

        {/* ACCOUNT */}
        <SettingsSection title="Account">
          <SettingsItem
            title="Manage Profile"
            icon="person"
            onPress={() => goTo("/settings/manage-profile")}
          />
          <SettingsItem
            title="Notifications"
            icon="notifications"
            onPress={() => goTo("/settings/notification")}
          />
          <SettingsItem
            title="Currency Settings"
            icon="paid"
            onPress={() => goTo("/settings/currency")}
          />
        </SettingsSection>

        {/* DATA */}
        <SettingsSection title="Data">
          <SettingsItem
            title="Data Backup"
            icon="cloud-upload"
            onPress={() => goTo("/settings/data-backup")}
            subLabel="Last backed up: Yesterday"
          />
          <SettingsItem
            title="Export Data"
            icon="ios-share"
            onPress={() => goTo("/settings/export-data")}
          />
          <SettingsItem
            title="Import Data"
            icon="file-download"
            onPress={() => goTo("/settings/import-data")}
          />
        </SettingsSection>

        {/* SECURITY */}
        <SettingsSection title="Security & Privacy">
          <SettingsItem
            title="Enable Biometric Lock"
            icon="fingerprint"
            switchEnabled
            switchValue={!!biometricEnabled}
            onToggle={async () => {
              if (biometricSupported === false) {
                Alert.alert(
                  "Biometric unavailable",
                  "Your device does not have biometrics set up. Enable Face ID / Touch ID or fingerprint in system settings first."
                );
                return;
              }
              try {
                await toggleBiometric();
              } catch {
                Alert.alert("Biometric error", "We couldn't update biometric lock. Try again.");
              }
            }}
            onPress={() => {}}
          />
          <SettingsItem
            title="Privacy Policy"
            icon="privacy-tip"
            onPress={() => goTo("/settings/privacy")}
          />
          <SettingsItem
            title="Terms of Service"
            icon="gavel"
            onPress={() => goTo("/settings/terms")}
          />
        </SettingsSection>

        {/* APP INFO */}
        <SettingsSection title="App Information">
          <SettingsItem
            title="Help & Support"
            icon="help"
            onPress={() => goTo("/settings/help")}
          />
          <SettingsItem
            title="Rate the App"
            icon="star"
            onPress={() => {}}
          />
          <SettingsItem
            title="App Version"
            icon="info"
            onPress={() => {}}
            rightLabel="1.2.3"
          />
        </SettingsSection>

        {/* Logout */}
        <Pressable
          style={styles.logoutBtn}
          onPress={() => {
            clearAuthSession();
            router.replace("/screens/LoginScreen");
          }}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

/* -------------------- COMPONENTS -------------------- */

type SettingsItemProps = {
  title: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  onPress: () => void;
  subLabel?: string;
  rightLabel?: string;
  switchEnabled?: boolean;
  switchValue?: boolean;
  onToggle?: () => void | Promise<void>;
};

const SettingsItem: React.FC<SettingsItemProps> = ({
  title,
  icon,
  subLabel,
  rightLabel,
  switchEnabled,
  onPress,
  switchValue,
  onToggle,
}) => {
  return (
    <Pressable style={styles.item} onPress={onPress}>
      <View style={styles.itemLeft}>
        <View style={styles.iconWrap}>
          <MaterialIcons name={icon} size={22} color="#0b6aef" />
        </View>

        <View>
          <Text style={styles.itemTitle}>{title}</Text>
          {subLabel ? <Text style={styles.subLabel}>{subLabel}</Text> : null}
        </View>
      </View>

      {/* Right side */}
      {rightLabel ? (
        <Text style={styles.rightLabel}>{rightLabel}</Text>
      ) : switchEnabled ? (
        <Switch
          value={!!switchValue}
          onValueChange={() => {
            if (onToggle) {
              onToggle();
            }
          }}
        />
      ) : (
        <MaterialIcons name="chevron-right" size={22} color="#8A8A8E" />
      )}
    </Pressable>
  );
};

type SettingsSectionProps = {
  title: string;
  children: React.ReactNode;
};

const SettingsSection: React.FC<SettingsSectionProps> = ({
  title,
  children,
}) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.sectionCard}>{children}</View>
  </View>
);

/* -------------------- STYLES -------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7f8",
  },

  header: {
    paddingHorizontal: 14,
    paddingTop: 30,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  backBtn: {
    height: 40,
    paddingTop:10,
    width: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: "#1C1C1E",
  },

  spacer: {
    width: 40,
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 999,
  },

  profileTextWrap: {
    marginLeft: 12,
  },

  profileName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1C1C1E",
  },

  profileEmail: {
    fontSize: 13,
    color: "#8A8A8E",
  },

  section: {
    marginTop: 24,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#8A8A8E",
    marginBottom: 8,
    textTransform: "uppercase",
  },

  sectionCard: {
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E0E0E0",
  },

  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#0b6aef22",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  itemTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1C1C1E",
  },

  subLabel: {
    fontSize: 12,
    color: "#8A8A8E",
    marginTop: 2,
  },

  rightLabel: {
    fontSize: 14,
    color: "#8A8A8E",
    fontWeight: "600",
  },

  switchMock: {
    width: 44,
    height: 24,
    borderRadius: 20,
    backgroundColor: "#0b6aef55",
  },

  logoutBtn: {
    marginTop: 20,
    backgroundColor: "rgba(255,0,0,0.1)",
    paddingVertical: 14,
    borderRadius: 12,
  },

  logoutText: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    color: "#D04242",
  },
});
