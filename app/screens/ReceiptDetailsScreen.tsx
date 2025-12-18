import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  StyleSheet,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

import { Palette } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/use-responsive-layout";
import { useCurrency } from "@/hooks/use-currency";

const ReceiptDetailsScreen = () => {
  const { paddedContainer, width } = useResponsiveLayout();
  const isCompact = width < 640;
  const router = useRouter();
  const { format } = useCurrency();

  const params = useLocalSearchParams<{
    ocrText?: string;
    vendor_name?: string;
    purchase_date?: string;
    total_amount?: string;
    imageUri?: string;
  }>();

  const initialMerchant =
    (typeof params.vendor_name === "string" && params.vendor_name) || "The Corner Cafe";
  const initialAmount =
    (typeof params.total_amount === "string" && params.total_amount) || "24.50";
  const initialDate =
    (typeof params.purchase_date === "string" && params.purchase_date) || "Oct 26, 2023";
  const initialNotes =
    (typeof params.ocrText === "string" && params.ocrText.trim().length > 0
      ? params.ocrText
      : "");

  const [merchant, setMerchant] = useState(initialMerchant);
  const [amount, setAmount] = useState(initialAmount);
  const [date, setDate] = useState(initialDate);
  const [category, setCategory] = useState("Food & Drink");
  const [notes, setNotes] = useState(initialNotes);

  const numericAmount = Number(amount) || 0;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={[styles.wrapper, paddedContainer]}>
        <View style={styles.card}>
          <View style={styles.appBar}>
            <View style={styles.headerLeft}>
              <Pressable style={styles.iconBtn} onPress={() => router.back()}>
                <MaterialIcons name="arrow-back" size={22} color={Palette.textLight} />
              </Pressable>
              <Text style={styles.headerTitle}>Receipt details</Text>
            </View>
            <TouchableOpacity style={styles.saveBtn}>
              <MaterialIcons name="check" size={18} color="#fff" />
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.content, { paddingBottom: 28 }]}
          >
            <ImageBackground
              source={{
                uri:
                  (typeof params.imageUri === "string" && params.imageUri) ||
                  "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
              }}
              style={[styles.hero, { height: isCompact ? 210 : 250 }]}
              imageStyle={styles.heroImage}
            >
              <View style={styles.heroOverlay} />
              <View style={styles.heroMeta}>
                <View style={styles.heroBadge}>
                  <MaterialIcons name="photo-camera" size={18} color="#fff" />
                  <Text style={styles.heroBadgeText}>Receipt preview</Text>
                </View>
                <Text style={styles.heroTitle}>{merchant}</Text>
                <Text style={styles.heroSubtitle}>{date}</Text>
              </View>
            </ImageBackground>

            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <View>
                  <Text style={styles.summaryLabel}>Total</Text>
                  <Text style={styles.summaryAmount}>{format(numericAmount)}</Text>
                </View>
                <View style={styles.statusPill}>
                  <MaterialIcons name="task-alt" size={16} color={Palette.success} />
                  <Text style={styles.statusPillText}>Ready to file</Text>
                </View>
              </View>
              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <View style={styles.metaIcon}>
                    <MaterialIcons name="storefront" size={18} color={Palette.primary} />
                  </View>
                  <View>
                    <Text style={styles.metaLabel}>Merchant</Text>
                    <Text style={styles.metaValue}>{merchant}</Text>
                  </View>
                </View>
                <View style={styles.metaItem}>
                  <View style={[styles.metaIcon, { backgroundColor: "rgba(255,138,0,0.12)" }]}>
                    <MaterialIcons name="restaurant" size={18} color="#FF8A00" />
                  </View>
                  <View>
                    <Text style={styles.metaLabel}>Category</Text>
                    <Text style={styles.metaValue}>{category}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.chipRow}>
                <View style={styles.chip}>
                  <MaterialIcons name="calendar-today" size={14} color={Palette.textLight} />
                  <Text style={styles.chipText}>{date}</Text>
                </View>
                <View style={styles.chip}>
                  <MaterialIcons name="cloud-upload" size={14} color={Palette.textLight} />
                  <Text style={styles.chipText}>Auto-upload on</Text>
                </View>
              </View>
            </View>

            <View style={styles.formCard}>
              <Field
                label="Merchant"
                value={merchant}
                onChangeText={setMerchant}
                icon="storefront"
                placeholder="Where did you purchase?"
              />
              <View style={isCompact ? { gap: 12 } : styles.row}>
                <Field
                  label="Total amount"
                  value={amount}
                  onChangeText={setAmount}
                  icon="attach-money"
                  keyboardType="decimal-pad"
                  style={styles.flex}
                />
                <Field
                  label="Date"
                  value={date}
                  onChangeText={setDate}
                  icon="calendar-today"
                  style={styles.flex}
                />
              </View>
              <Field
                label="Category"
                value={category}
                onChangeText={setCategory}
                icon="restaurant"
                placeholder="Select or type a category"
              />
              <Field
                label="Notes"
                value={notes}
                onChangeText={setNotes}
                placeholder="Add tags, attendees, or reminders"
                icon="notes"
                multiline
                numberOfLines={4}
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

type FieldProps = React.ComponentProps<typeof TextInput> & {
  label: string;
  icon?: keyof typeof MaterialIcons.glyphMap;
};

const Field = ({ label, icon, style, ...inputProps }: FieldProps) => (
  <View style={styles.field}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <View style={styles.inputShell}>
      {icon && (
        <View style={styles.inputIcon}>
          <MaterialIcons name={icon} size={18} color={Palette.mutedLight} />
        </View>
      )}
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor="rgba(17,24,39,0.45)"
        {...inputProps}
      />
    </View>
  </View>
);

export default ReceiptDetailsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.backgroundLight,
  },
  wrapper: {
    flex: 1,
    paddingVertical: 12,
  },
  card: {
    flex: 1,
    borderRadius: 22,
    backgroundColor: "#fff",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  appBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Palette.borderLight,
    backgroundColor: "rgba(255,255,255,0.96)",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Palette.textLight,
  },
  iconBtn: {
    height: 40,
    width: 40,
    borderRadius: 12,
    backgroundColor: "#F3F6FB",
    alignItems: "center",
    justifyContent: "center",
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Palette.primary,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  saveText: {
    color: "#fff",
    fontWeight: "700",
  },
  content: {
    padding: 16,
    gap: 18,
  },
  hero: {
    width: "100%",
    borderRadius: 16,
    overflow: "hidden",
  },
  heroImage: {
    borderRadius: 16,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  heroMeta: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    gap: 6,
  },
  heroBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  heroBadgeText: {
    color: "#fff",
    fontWeight: "700",
  },
  heroTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.9)",
  },
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    gap: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.borderLight,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: {
    color: Palette.mutedLight,
    fontWeight: "600",
  },
  summaryAmount: {
    fontSize: 30,
    fontWeight: "800",
    color: Palette.textLight,
  },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "rgba(46,204,113,0.14)",
  },
  statusPillText: {
    color: Palette.success,
    fontWeight: "700",
  },
  metaRow: {
    flexDirection: "row",
    gap: 14,
  },
  metaItem: {
    flex: 1,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  metaIcon: {
    height: 38,
    width: 38,
    borderRadius: 12,
    backgroundColor: "rgba(11,105,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  metaLabel: {
    color: Palette.mutedLight,
    fontWeight: "600",
  },
  metaValue: {
    color: Palette.textLight,
    fontWeight: "700",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(5,9,16,0.04)",
  },
  chipText: {
    color: Palette.textLight,
    fontWeight: "600",
    fontSize: 12,
  },
  formCard: {
    gap: 14,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.borderLight,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  flex: {
    flex: 1,
  },
  field: {
    gap: 8,
  },
  fieldLabel: {
    color: Palette.mutedLight,
    fontWeight: "700",
  },
  inputShell: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#F7F9FC",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.borderLight,
  },
  inputIcon: {
    width: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    flex: 1,
    height: 52,
    paddingHorizontal: 12,
    color: Palette.textLight,
    fontWeight: "600",
  },
});
