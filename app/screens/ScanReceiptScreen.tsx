import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  View,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";

import { Palette } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";

const tips = [
  {
    title: "Align within the frame",
    detail: "Place receipts on a flat surface and fill the guides",
    icon: "crop-free",
  },
  {
    title: "Avoid harsh shadows",
    detail: "Use flash or extra light so totals stay legible",
    icon: "highlight",
  },
  {
    title: "Multi-page receipts",
    detail: "Capture pages separately then merge automatically",
    icon: "layers",
  },
];

const recentCaptures = [
  { merchant: "Blue Bottle", status: "Processed", time: "Today • 10:24 AM" },
  { merchant: "Whole Foods", status: "Queued", time: "Yesterday • 7:18 PM" },
  { merchant: "Lime", status: "Failed", time: "Oct 27 • 5:03 PM" },
];

export default function ScanReceiptScreen() {
  const router = useRouter();
  const { paddedContainer } = useResponsiveLayout();
  const cameraRef = useRef<CameraView | null>(null);
  const [permission, requestPermission] = useCameraPermissions();

  const [flashEnabled, setFlashEnabled] = useState(false);
  const [autoUpload, setAutoUpload] = useState(true);
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<CameraType>("back");

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleCapture = async () => {
    if (isCapturing || !cameraRef.current || !permission?.granted) return;

    try {
      setIsCapturing(true);
      const photo = await cameraRef.current.takePictureAsync();
      setPreviewUri(photo?.uri ?? null);
    } catch (error) {
      console.warn("Failed to capture photo", error);
    } finally {
      setIsCapturing(false);
    }
  };

  const handleRetake = () => {
    setPreviewUri(null);
  };

  const handleContinue = () => {
    router.push("/screens/ReceiptDetailsScreen");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={[styles.content, paddedContainer]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable style={styles.iconButton} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={22} color={Palette.textLight} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Scan receipt</Text>
            <Text style={styles.subtitle}>Autocrop the paper and extract totals</Text>
          </View>
          <Pressable style={styles.historyButton}>
            <MaterialIcons name="history" size={20} color={Palette.primary} />
            <Text style={styles.historyText}>History</Text>
          </Pressable>
        </View>

        <View style={styles.cameraShell}>
          <View style={styles.cameraFrame}>
            {previewUri ? (
              <ImageBackground source={{ uri: previewUri }} style={styles.previewImage}>
                <View style={styles.previewBadge}>
                  <MaterialIcons name="check-circle" size={18} color="#fff" />
                  <Text style={styles.previewBadgeText}>Captured</Text>
                </View>
              </ImageBackground>
            ) : (
              <CameraView
                ref={cameraRef}
                style={styles.cameraSurface}
                facing={cameraFacing}
                enableTorch={flashEnabled}
                mode="picture"
              >
                <View style={styles.cameraOverlay}>
                  {!permission?.granted ? (
                    <View style={styles.permissionNotice}>
                      <MaterialIcons name="camera-alt" size={32} color="#fff" />
                      <Text style={styles.permissionTitle}>Camera permission needed</Text>
                      <Text style={styles.permissionHint}>
                        Allow access to scan receipts with your camera.
                      </Text>
                      <Pressable style={styles.permissionBtn} onPress={requestPermission}>
                        <Text style={styles.permissionBtnText}>Grant access</Text>
                      </Pressable>
                    </View>
                  ) : (
                    <>
                      <MaterialIcons name="center-focus-strong" size={42} color="#fff" />
                      <Text style={styles.cameraHint}>Align the receipt within the guides</Text>
                    </>
                  )}
                </View>
              </CameraView>
            )}
            <View style={styles.corner} />
            <View style={[styles.corner, styles.cornerTopRight]} />
            <View style={[styles.corner, styles.cornerBottomLeft]} />
            <View style={[styles.corner, styles.cornerBottomRight]} />
            {isCapturing && (
              <View style={styles.processingOverlay}>
                <ActivityIndicator color="#fff" />
                <Text style={styles.processingText}>Capturing…</Text>
              </View>
            )}
          </View>
          <View style={styles.cameraActions}>
            <Pressable style={styles.cameraOption} onPress={() => setFlashEnabled((prev) => !prev)}>
              <MaterialIcons
                name={flashEnabled ? "flash-on" : "flash-off"}
                size={22}
                color={flashEnabled ? Palette.primary : Palette.mutedLight}
              />
              <Text style={styles.cameraOptionText}>Flash</Text>
            </Pressable>
            <Pressable
              style={styles.cameraOption}
              onPress={() => setCameraFacing((prev) => (prev === "back" ? "front" : "back"))}
            >
              <MaterialIcons name="flip-camera-android" size={22} color={Palette.mutedLight} />
              <Text style={styles.cameraOptionText}>Flip</Text>
            </Pressable>
            <Pressable style={styles.cameraOption} onPress={() => setAutoUpload((prev) => !prev)}>
              <MaterialIcons
                name={autoUpload ? "cloud-upload" : "cloud-off"}
                size={22}
                color={autoUpload ? Palette.primary : Palette.mutedLight}
              />
              <Text style={styles.cameraOptionText}>Auto upload</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Flash assist</Text>
              <Text style={styles.settingMeta}>Use torch below 40% brightness</Text>
            </View>
            <Switch
              value={flashEnabled}
              onValueChange={setFlashEnabled}
              trackColor={{ false: Palette.borderLight, true: Palette.primary }}
            />
          </View>
          <View style={styles.separator} />
          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Auto upload</Text>
              <Text style={styles.settingMeta}>Send captures straight to Inbox</Text>
            </View>
            <Switch
              value={autoUpload}
              onValueChange={setAutoUpload}
              trackColor={{ false: Palette.borderLight, true: Palette.primary }}
            />
          </View>
        </View>

        <View style={styles.actionsRow}>
          <Pressable style={styles.secondaryBtn}>
            <MaterialIcons name="upload-file" size={20} color={Palette.primary} />
            <Text style={styles.secondaryBtnText}>Upload PDF</Text>
          </Pressable>
          <Pressable
            style={styles.captureBtn}
            onPress={previewUri ? handleRetake : handleCapture}
            disabled={isCapturing}
          >
            {isCapturing ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.captureText}>{previewUri ? "Retake" : "Capture"}</Text>
            )}
          </Pressable>
        </View>

        {previewUri && (
          <Pressable style={styles.reviewBtn} onPress={handleContinue}>
            <MaterialIcons name="arrow-forward" size={20} color="#fff" />
            <Text style={styles.reviewText}>Review & continue</Text>
          </Pressable>
        )}

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Pro tips</Text>
          {tips.map((tip) => (
            <View key={tip.title} style={styles.tipRow}>
              <View style={styles.tipIcon}>
                <MaterialIcons name={tip.icon as any} size={20} color={Palette.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.tipDetail}>{tip.detail}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.historyCard}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>Recent captures</Text>
            <Text style={styles.historyHelper}>Last 24 hrs</Text>
          </View>
          {recentCaptures.map((capture, index) => (
            <View
              key={capture.merchant}
              style={[styles.captureRow, index < recentCaptures.length - 1 && styles.captureDivider]}
            >
              <View>
                <Text style={styles.captureMerchant}>{capture.merchant}</Text>
                <Text style={styles.captureMeta}>{capture.time}</Text>
              </View>
              <Text
                style={[
                  styles.captureStatus,
                  capture.status === "Failed" && styles.captureStatusDanger,
                  capture.status === "Queued" && styles.captureStatusWarning,
                ]}
              >
                {capture.status}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.backgroundLight,
  },
  content: {
    padding: 20,
    gap: 20,
    paddingBottom: 48,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconButton: {
    height: 44,
    width: 44,
    borderRadius: 14,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: Palette.textLight,
  },
  subtitle: {
    color: Palette.mutedLight,
    marginTop: 2,
  },
  historyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: "rgba(11,105,255,0.1)",
  },
  historyText: {
    color: Palette.primary,
    fontWeight: "600",
  },
  cameraShell: {
    backgroundColor: Palette.cardLight,
    borderRadius: 28,
    padding: 18,
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  cameraFrame: {
    height: 320,
    borderRadius: 24,
    backgroundColor: "#050910",
    overflow: "hidden",
  },
  previewImage: {
    flex: 1,
    justifyContent: "flex-end",
  },
  previewBadge: {
    alignSelf: "flex-start",
    margin: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.6)",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  previewBadgeText: {
    color: "#fff",
    fontWeight: "600",
  },
  cameraSurface: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#050910",
  },
  cameraOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  cameraHint: {
    color: "rgba(255,255,255,0.8)",
  },
  permissionNotice: {
    paddingHorizontal: 24,
    alignItems: "center",
    gap: 8,
  },
  permissionTitle: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  permissionHint: {
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
  },
  permissionBtn: {
    marginTop: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#0B69FF",
  },
  permissionBtnText: {
    color: "#fff",
    fontWeight: "700",
  },
  corner: {
    position: "absolute",
    height: 36,
    width: 36,
    borderColor: "rgba(255,255,255,0.8)",
    borderLeftWidth: 4,
    borderTopWidth: 4,
  },
  cornerTopRight: {
    right: 0,
    transform: [{ rotateY: "180deg" }],
  },
  cornerBottomLeft: {
    bottom: 0,
    transform: [{ rotateX: "180deg" }],
  },
  cornerBottomRight: {
    right: 0,
    bottom: 0,
    transform: [{ rotate: "180deg" }],
  },
  processingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  processingText: {
    color: "#fff",
    fontWeight: "600",
  },
  cameraActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cameraOption: {
    alignItems: "center",
    gap: 4,
  },
  cameraOptionText: {
    fontSize: 12,
    color: Palette.mutedLight,
  },
  settingsCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: Palette.textLight,
  },
  settingMeta: {
    color: Palette.mutedLight,
    marginTop: 2,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Palette.borderLight,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  secondaryBtn: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Palette.primary,
    backgroundColor: "#fff",
    paddingVertical: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  secondaryBtnText: {
    color: Palette.primary,
    fontWeight: "600",
  },
  captureBtn: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: Palette.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
  },
  captureText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  reviewBtn: {
    marginTop: -4,
    borderRadius: 18,
    backgroundColor: Palette.primary,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  reviewText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Palette.textLight,
  },
  tipRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  tipIcon: {
    height: 40,
    width: 40,
    borderRadius: 12,
    backgroundColor: "rgba(11,105,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  tipTitle: {
    fontWeight: "600",
    color: Palette.textLight,
  },
  tipDetail: {
    color: Palette.mutedLight,
    marginTop: 2,
  },
  historyCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    gap: 12,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  historyHelper: {
    color: Palette.mutedLight,
  },
  captureRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  captureDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Palette.borderLight,
  },
  captureMerchant: {
    fontWeight: "600",
    color: Palette.textLight,
  },
  captureMeta: {
    color: Palette.mutedLight,
    marginTop: 2,
  },
  captureStatus: {
    fontWeight: "600",
    color: Palette.success,
  },
  captureStatusDanger: {
    color: Palette.danger,
  },
  captureStatusWarning: {
    color: Palette.warning,
  },
});
