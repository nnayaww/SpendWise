import React, { JSX, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  GestureResponderEvent,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

type NotificationVariant = "warning" | "bill" | "feature" | "payment";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timeLabel: string; // e.g. "2h ago", "1d ago"
  variant: NotificationVariant;
  unread?: boolean;
}

const SAMPLE_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "1",
    title: "Budget Almost Exceeded",
    message: "You have spent 90% of your 'Dining Out' budget.",
    timeLabel: "2h ago",
    variant: "warning",
    unread: true,
  },
  {
    id: "2",
    title: "Bill Due Soon: Electricity",
    message: "Your electricity bill of $75.50 is due tomorrow.",
    timeLabel: "8h ago",
    variant: "bill",
    unread: false,
  },
  {
    id: "3",
    title: "New Feature: Smart Budgets",
    message: "Automatically create budgets based on your spending habits.",
    timeLabel: "1d ago",
    variant: "feature",
    unread: false,
  },
  {
    id: "4",
    title: "Payment Received",
    message: "You received a payment of $250.00 from Jane Doe.",
    timeLabel: "1d ago",
    variant: "payment",
    unread: false,
  },
];

type NotificationFilter = "all" | "bills" | "budgets";

function variantColor(variant: NotificationVariant): { bg: string; icon: string } {
  switch (variant) {
    case "warning":
      return { bg: "rgba(255,138,0,0.12)", icon: "#FF8A00" };
    case "bill":
      return { bg: "rgba(11,105,255,0.12)", icon: "#0B69FF" };
    case "feature":
      return { bg: "rgba(11,105,255,0.12)", icon: "#0B69FF" };
    case "payment":
      return { bg: "rgba(16,185,129,0.12)", icon: "#10B981" };
    default:
      return { bg: "rgba(0,0,0,0.05)", icon: "#1A202C" };
  }
}

type NotificationCardProps = {
  item: NotificationItem;
  onPress?: (event: GestureResponderEvent) => void;
};

const NotificationCard: React.FC<NotificationCardProps> = ({ item, onPress }) => {
  const colors = variantColor(item.variant);

  const iconName =
    item.variant === "warning"
      ? "warning"
      : item.variant === "bill"
      ? "receipt-long"
      : item.variant === "feature"
      ? "sparkles"
      : "payment";

  return (
    <Pressable onPress={onPress} style={styles.card} android_ripple={{ color: "#00000006" }}>
      <View style={[styles.iconWrap, { backgroundColor: colors.bg }]}>
        <MaterialIcons name={iconName as any} size={20} color={colors.icon} />
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardMessage} numberOfLines={2}>
          {item.message}
        </Text>
      </View>

      <View style={styles.cardMeta}>
        <Text style={styles.timeText}>{item.timeLabel}</Text>
        {item.unread ? <View style={styles.unreadDot} /> : null}
      </View>
    </Pressable>
  );
};

export default function NotificationsScreen(): JSX.Element {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<NotificationFilter>("all");

  const handleBack = (): void => {
    router.back();
  };

  const filteredNotifications = useMemo(() => {
    switch (activeFilter) {
      case "bills":
        return SAMPLE_NOTIFICATIONS.filter((n) => n.variant === "bill");
      case "budgets":
        return SAMPLE_NOTIFICATIONS.filter(
          (n) => n.variant === "warning" || n.variant === "feature",
        );
      case "all":
      default:
        return SAMPLE_NOTIFICATIONS;
    }
  }, [activeFilter]);

  const renderItem = ({ item }: { item: NotificationItem }) => (
    <NotificationCard
      item={item}
      onPress={() => {
        // TODO: navigate to detail or perform action
        console.log("Tapped notification", item.id);
      }}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right", "bottom"]}>
      <View style={styles.container}>
        {/* Top bar */}
        <View style={styles.header}>
          <Pressable style={styles.backBtn} onPress={handleBack} accessibilityLabel="Go back">
            <MaterialIcons name="arrow-back" size={22} color="#1A202C" />
          </Pressable>

          <Text style={styles.headerTitle}>Notifications</Text>

          <Pressable
            style={styles.settingsBtn}
            onPress={() => console.log("Open settings")}
            accessibilityLabel="Open settings"
          >
            <MaterialIcons name="settings" size={22} color="#1A202C" />
          </Pressable>
        </View>

        {/* Filters row */}
        <View style={styles.filterRow}>
          <Pressable
            style={[styles.filterPill, activeFilter === "all" && styles.filterActive]}
            onPress={() => setActiveFilter("all")}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === "all" && styles.filterActiveText,
              ]}
            >
              All
            </Text>
          </Pressable>

          <Pressable
            style={[styles.filterPill, activeFilter === "bills" && styles.filterActive]}
            onPress={() => setActiveFilter("bills")}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === "bills" && styles.filterActiveText,
              ]}
            >
              Bills
            </Text>
          </Pressable>

          <Pressable
            style={[styles.filterPill, activeFilter === "budgets" && styles.filterActive]}
            onPress={() => setActiveFilter("budgets")}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === "budgets" && styles.filterActiveText,
              ]}
            >
              Budgets
            </Text>
          </Pressable>
        </View>

        {/* List */}
        <FlatList
          data={filteredNotifications}
          keyExtractor={(i) => i.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    </SafeAreaView>
  );
}

/* Styles */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F7F8FC",
  },
  container: {
    flex: 1,
    backgroundColor: "#F7F8FC",
  },

  header: {
    width: "100%",
    paddingTop: 12,
    paddingBottom: 10,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(255,255,255,0.9)",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E6E9F0",
  },

  backBtn: {
    height: 40,
    width: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  settingsBtn: {
    height: 40,
    width: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    color: "#1A202C",
  },

  filterRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },

  filterPill: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },

  filterActive: {
    backgroundColor: "#0B69FF",
  },

  filterText: {
    fontSize: 14,
    color: "#1A202C",
    fontWeight: "600",
  },

  filterActiveText: {
    color: "#FFFFFF",
  },

  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 24,
  },

  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },

  iconWrap: {
    height: 40,
    width: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  cardContent: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A202C",
    marginBottom: 4,
  },

  cardMessage: {
    fontSize: 13,
    color: "#60728a",
  },

  cardMeta: {
    marginLeft: 8,
    alignItems: "flex-end",
    justifyContent: "space-between",
  },

  timeText: {
    fontSize: 12,
    color: "#60728a",
  },

  unreadDot: {
    marginTop: 8,
    height: 10,
    width: 10,
    borderRadius: 10,
    backgroundColor: "#0B69FF",
  },

  separator: {
    height: 12,
  },
});
