import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ImageBackground,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as DocumentPicker from "expo-document-picker";

import { Palette } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import { useProfile } from "@/hooks/use-profile";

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
  const { authToken } = useProfile();
  const cameraRef = useRef<CameraView | null>(null);
  const [permission, requestPermission] = useCameraPermissions();

  const [flashEnabled, setFlashEnabled] = useState(false);
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showTipsModal, setShowTipsModal] = useState(true);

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

  const handleContinue = async () => {
    if (!previewUri) {
      Alert.alert("No receipt captured", "Please capture a photo of your receipt first.");
      return;
    }

    if (!authToken) {
      Alert.alert(
        "Sign-in required",
        "You need to be signed in before scanning receipts. Please log in, then try again."
      );
      return;
    }

    try {
      setIsProcessing(true);

      const formData = new FormData();
      formData.append("file", {
        uri: previewUri,
        name: "receipt.jpg",
        type: "image/jpeg",
      } as any);

      const response = await fetch(
        "https://receipt-management-latest.onrender.com/api/ocr/extract",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${authToken}`,
          },
          body: formData,
        }
      );

      const rawBody = await response.text();
      let json: any = null;
      try {
        json = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        // non-JSON response, keep text for error message below
      }

      if (!response.ok) {
        const serverMessage = json?.message || json?.error || rawBody;
        throw new Error(serverMessage || `Request failed with status ${response.status}`);
      }

      if (!json || (!json.data && !json.text)) {
        throw new Error("Unexpected response from OCR service");
      }

      const {
        text: ocrText,
        parsed_fields,
      } = (json.data ?? json) as {
        text?: string;
        parsed_fields?: {
          vendor_name?: string;
          purchase_date?: string;
          total_amount?: number | string;
        };
      };

      router.push({
        pathname: "/screens/ReceiptDetailsScreen",
        params: {
          ocrText: ocrText ?? "",
          vendor_name: parsed_fields?.vendor_name ?? "",
          purchase_date: parsed_fields?.purchase_date ?? "",
          total_amount:
            parsed_fields?.total_amount !== undefined &&
            parsed_fields?.total_amount !== null
              ? String(parsed_fields.total_amount)
              : "",
          imageUri: previewUri,
        },
      });
    } catch (error) {
      console.warn("Failed to process receipt", error);
      Alert.alert(
        "Processing failed",
        "We couldn't read this receipt. Please try again with a clearer photo."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={[styles.content, paddedContainer]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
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
                facing="back"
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
          </View>
        </View>

        {/* Flash assist and auto upload settings removed as requested */}

        <View style={styles.actionsRow}>
          <Pressable
            style={styles.secondaryBtn}
            onPress={async () => {
              try {
                const result = await DocumentPicker.getDocumentAsync({
                  type: "application/pdf",
                  copyToCacheDirectory: true,
                  multiple: false,
                });

                if (result.canceled) {
                  return;
                }

                const file = result.assets?.[0];
                if (file) {
                  Alert.alert("PDF selected", file.name ?? "Your receipt PDF has been selected.");
                }
              } catch (error) {
                Alert.alert("Upload failed", "We couldn't open your PDF. Please try again.");
              }
            }}
          >
            <MaterialIcons name="upload-file" size={20} color={Palette.primary} />
            <Text style={styles.secondaryBtnText}>Upload PDF</Text>
          </Pressable>
          <Pressable
            style={styles.captureBtn}
            onPress={previewUri ? handleRetake : handleCapture}
            disabled={isCapturing || isProcessing}
          >
            {isCapturing ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.captureText}>{previewUri ? "Retake" : "Capture"}</Text>
            )}
          </Pressable>
        </View>

        {previewUri && (
          <Pressable
            style={[styles.reviewBtn, isProcessing && styles.reviewBtnDisabled]}
            onPress={handleContinue}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <ActivityIndicator color="#fff" />
                <Text style={styles.reviewText}>Processing receipt…</Text>
              </>
            ) : (
              <>
                <MaterialIcons name="arrow-forward" size={20} color="#fff" />
                <Text style={styles.reviewText}>Review & continue</Text>
              </>
            )}
          </Pressable>
        )}

        {/* Pro tips are now shown as a popup when the screen launches */}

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
        <Modal
          visible={showTipsModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowTipsModal(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Pro tips</Text>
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

              <Pressable style={styles.modalButton} onPress={() => setShowTipsModal(false)}>
                <Text style={styles.modalButtonText}>Okay</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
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
    justifyContent: "space-between",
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
    justifyContent: "flex-start",
  },
  cameraOption: {
    alignItems: "center",
    gap: 4,
  },
  cameraOptionText: {
    fontSize: 12,
    color: Palette.mutedLight,
  },
  // Settings card removed (flash assist and auto upload)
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
  reviewBtnDisabled: {
    opacity: 0.7,
  },
  reviewText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  modalContent: {
    width: "100%",
    borderRadius: 20,
    padding: 20,
    backgroundColor: "#fff",
    gap: 14,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Palette.textLight,
    marginBottom: 4,
  },
  modalButton: {
    marginTop: 6,
    alignSelf: "flex-end",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: Palette.primary,
  },
  modalButtonText: {
    color: "#fff",
    fontWeight: "600",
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
