// ReportsScreen.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
  Pressable,
  LayoutChangeEvent,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Svg, { Circle } from "react-native-svg";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  withTiming,
  withDelay,
  Easing,
  runOnJS,
  SharedValue,
} from "react-native-reanimated";
import { JSX } from "react/jsx-runtime";

import { useBudgets } from "@/hooks/use-budgets";
import { useCurrency } from "@/hooks/use-currency";
type Timeframe = "Week" | "Month" | "Year" | "All";

type WeekEntry = {
  id: string;
  label: string; // e.g. "W1" or "M1" or "Jan"
  value: number; // numeric spending amount
};

type Category = {
  id: string;
  name: string;
  color: string;
  value: number; // raw amount (used to compute percent)
};

const WINDOW_WIDTH = Dimensions.get("window").width;
const CHART_HEIGHT = 160;
const DONUT_SIZE = 112; // outer square for donut
const DONUT_RADIUS = 40; // circle radius used for stroke math
const DONUT_STROKE = 12;

// collect all bar ids so shared values are created once in a stable order
const ALL_BAR_IDS = [
  "w1", "w2", "w3", "w4", "w5", "w6", "w7",
  "m1", "m2", "m3", "m4",
  "y1", "y2", "y3", "y4", "y5", "y6", "y7", "y8", "y9", "y10", "y11", "y12",
  "a1", "a2", "a3", "a4", "a5",
];

const bgColorTokens: Record<string, string> = {
  "bg-blue-100": "#2563EB",
  "bg-orange-100": "#FB923C",
  "bg-red-100": "#EF4444",
  "bg-green-100": "#22C55E",
};

const textColorTokens: Record<string, string> = {
  "text-blue-600": "#2563EB",
  "text-orange-500": "#F97316",
  "text-red-500": "#EF4444",
  "text-green-500": "#22C55E",
};

function resolveBudgetColor(bgToken?: string, textToken?: string, fallback?: string) {
  if (textToken && textColorTokens[textToken]) return textColorTokens[textToken];
  if (bgToken && bgColorTokens[bgToken]) return bgColorTokens[bgToken];
  return fallback ?? "#0B69FF";
}

/* ------------------ Sample datasets (realistic) ------------------ */
const DATASETS = {
  Week: {
    rangeLabel: "Oct 25 - Oct 31",
    bars: [
      { id: "w1", label: "Mon", value: 45 },
      { id: "w2", label: "Tue", value: 80 },
      { id: "w3", label: "Wed", value: 110 },
      { id: "w4", label: "Thu", value: 60 },
      { id: "w5", label: "Fri", value: 95 },
      { id: "w6", label: "Sat", value: 40 },
      { id: "w7", label: "Sun", value: 75 },
    ] as WeekEntry[],
    categories: [
      { id: "c1", name: "Groceries", color: "#FF8A00", value: 120 },
      { id: "c2", name: "Transport", color: "#34D399", value: 80 },
      { id: "c3", name: "Entertainment", color: "#60A5FA", value: 50 },
      { id: "c4", name: "Utilities", color: "#A78BFA", value: 40 },
    ] as Category[],
  },

  Month: {
    rangeLabel: "Oct 1 - Oct 31",
    bars: [
      { id: "m1", label: "W1", value: 350 },
      { id: "m2", label: "W2", value: 650 },
      { id: "m3", label: "W3", value: 920 },
      { id: "m4", label: "W4", value: 520 },
    ] as WeekEntry[],
    categories: [
      { id: "c1", name: "Groceries", color: "#FF8A00", value: 860 },
      { id: "c2", name: "Transport", color: "#34D399", value: 610 },
      { id: "c3", name: "Entertainment", color: "#60A5FA", value: 480 },
      { id: "c4", name: "Utilities", color: "#A78BFA", value: 500 },
    ] as Category[],
  },

  Year: {
    rangeLabel: "Jan - Dec",
    bars: [
      { id: "y1", label: "Jan", value: 1200 },
      { id: "y2", label: "Feb", value: 980 },
      { id: "y3", label: "Mar", value: 1120 },
      { id: "y4", label: "Apr", value: 950 },
      { id: "y5", label: "May", value: 1250 },
      { id: "y6", label: "Jun", value: 980 },
      { id: "y7", label: "Jul", value: 1430 },
      { id: "y8", label: "Aug", value: 1310 },
      { id: "y9", label: "Sep", value: 1180 },
      { id: "y10", label: "Oct", value: 2450 },
      { id: "y11", label: "Nov", value: 2100 },
      { id: "y12", label: "Dec", value: 1700 },
    ] as WeekEntry[],
    categories: [
      { id: "c1", name: "Groceries", color: "#FF8A00", value: 11230 },
      { id: "c2", name: "Transport", color: "#34D399", value: 8120 },
      { id: "c3", name: "Entertainment", color: "#60A5FA", value: 7120 },
      { id: "c4", name: "Utilities", color: "#A78BFA", value: 6400 },
    ] as Category[],
  },

  All: {
    rangeLabel: "All time",
    bars: [
      { id: "a1", label: "2019", value: 12500 },
      { id: "a2", label: "2020", value: 14230 },
      { id: "a3", label: "2021", value: 17210 },
      { id: "a4", label: "2022", value: 18500 },
      { id: "a5", label: "2023", value: 22030 },
    ] as WeekEntry[],
    categories: [
      { id: "c1", name: "Groceries", color: "#FF8A00", value: 65230 },
      { id: "c2", name: "Transport", color: "#34D399", value: 41200 },
      { id: "c3", name: "Entertainment", color: "#60A5FA", value: 31800 },
      { id: "c4", name: "Utilities", color: "#A78BFA", value: 29500 },
    ] as Category[],
  },
};

/* ------------------ Helpers for donut rendering ------------------ */
/** compute arc lengths for svg strokeDasharray-based donut */
function computeDonutSegments(categories: Category[], r: number) {
  const circumference = 2 * Math.PI * r;
  const total = categories.reduce((s, c) => s + c.value, 0);
  if (total <= 0) return [];

  // Normalize and force the last segment to consume any rounding remainder
  let cumulative = 0;
  return categories.map((c, idx) => {
    const rawPortion = c.value / total;
    const portion = idx === categories.length - 1 ? Math.max(0, 1 - cumulative) : rawPortion;
    const dash = Math.max(0.001, portion * circumference);
    // Use contiguous offsets so arcs meet without a gap
    const offset = circumference * (1 - cumulative);
    cumulative += portion;
    return {
      color: c.color,
      dash,
      offset,
      portion,
    };
  });
}

/* ------------------ Tooltip component ------------------ */

type TooltipState = {
  visible: boolean;
  x: number;
  y: number;
  value: number | null;
  label?: string;
};

function Tooltip({ state }: { state: TooltipState }) {
  const { format } = useCurrency();
  if (!state.visible || state.value == null) return null;
  const left = Math.max(8, state.x - 40);
  const top = Math.max(8, state.y - 48);
  return (
    <View style={[tooltipStyles.tooltip, { left, top }]}>
      <Text style={tooltipStyles.tooltipText}>{state.label ?? ""}</Text>
      <Text style={tooltipStyles.tooltipValue}>{format(state.value)}</Text>
    </View>
  );
}

/* ------------------ Main Screen ------------------ */

export default function ReportsScreen(): JSX.Element {
  const [timeframe, setTimeframe] = useState<Timeframe>("Month");
  const insets = useSafeAreaInsets();
  const { monthlyBudgets, selectedMonth } = useBudgets();
  const { format } = useCurrency();
  const dataset = useMemo(() => {
    if (timeframe === "Week") return DATASETS.Week;
    if (timeframe === "Month") return DATASETS.Month;
    if (timeframe === "Year") return DATASETS.Year;
    return DATASETS.All;
  }, [timeframe]);

  const bars = dataset.bars;
  const budgetMonth = monthlyBudgets[selectedMonth];
  const categories: Category[] = useMemo(() => {
    // Use budget data only for Month view; otherwise rely on static dataset
    if (timeframe === "Month" && budgetMonth?.categories?.length) {
      return budgetMonth.categories.map((c, idx) => ({
        id: `budget-${idx}`,
        name: c.name,
        color: resolveBudgetColor(c.colorBg, c.colorText),
        value: c.spent,
      }));
    }
    return dataset.categories;
  }, [timeframe, budgetMonth, dataset.categories]);

  const totalSpent = bars.reduce((s, b) => s + b.value, 0);
  const totalCategories = categories.reduce((s, c) => s + c.value, 0);

  const maxValue = Math.max(...bars.map((b) => b.value), 1);
  const peak = Math.max(...bars.map((b) => b.value), 0);

  // Animated shared values for each bar height (static declarations to satisfy hook order)
  const barHeight_w1 = useSharedValue(0);
  const barHeight_w2 = useSharedValue(0);
  const barHeight_w3 = useSharedValue(0);
  const barHeight_w4 = useSharedValue(0);
  const barHeight_w5 = useSharedValue(0);
  const barHeight_w6 = useSharedValue(0);
  const barHeight_w7 = useSharedValue(0);
  const barHeight_m1 = useSharedValue(0);
  const barHeight_m2 = useSharedValue(0);
  const barHeight_m3 = useSharedValue(0);
  const barHeight_m4 = useSharedValue(0);
  const barHeight_y1 = useSharedValue(0);
  const barHeight_y2 = useSharedValue(0);
  const barHeight_y3 = useSharedValue(0);
  const barHeight_y4 = useSharedValue(0);
  const barHeight_y5 = useSharedValue(0);
  const barHeight_y6 = useSharedValue(0);
  const barHeight_y7 = useSharedValue(0);
  const barHeight_y8 = useSharedValue(0);
  const barHeight_y9 = useSharedValue(0);
  const barHeight_y10 = useSharedValue(0);
  const barHeight_y11 = useSharedValue(0);
  const barHeight_y12 = useSharedValue(0);
  const barHeight_a1 = useSharedValue(0);
  const barHeight_a2 = useSharedValue(0);
  const barHeight_a3 = useSharedValue(0);
  const barHeight_a4 = useSharedValue(0);
  const barHeight_a5 = useSharedValue(0);

  const barHeights: Record<string, SharedValue<number>> = {
    w1: barHeight_w1,
    w2: barHeight_w2,
    w3: barHeight_w3,
    w4: barHeight_w4,
    w5: barHeight_w5,
    w6: barHeight_w6,
    w7: barHeight_w7,
    m1: barHeight_m1,
    m2: barHeight_m2,
    m3: barHeight_m3,
    m4: barHeight_m4,
    y1: barHeight_y1,
    y2: barHeight_y2,
    y3: barHeight_y3,
    y4: barHeight_y4,
    y5: barHeight_y5,
    y6: barHeight_y6,
    y7: barHeight_y7,
    y8: barHeight_y8,
    y9: barHeight_y9,
    y10: barHeight_y10,
    y11: barHeight_y11,
    y12: barHeight_y12,
    a1: barHeight_a1,
    a2: barHeight_a2,
    a3: barHeight_a3,
    a4: barHeight_a4,
    a5: barHeight_a5,
  };

  // animate bars when dataset changes
  useEffect(() => {
    // stagger animations
    bars.forEach((b, i) => {
      const target = Math.max(6, (b.value / maxValue) * CHART_HEIGHT);
      const delay = i * 80;
      barHeights[b.id].value = withDelay(
        delay,
        withTiming(target, { duration: 600, easing: Easing.out(Easing.cubic) })
      );
    });
    // reset heights for any bars not in the current dataset
    const activeIds = new Set(bars.map((b) => b.id));
    ALL_BAR_IDS.forEach((id) => {
      if (!activeIds.has(id)) {
        barHeights[id].value = 0;
      }
    });
  }, [bars, maxValue]);

  // tooltip state (simple RN view)
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    value: null,
    label: "",
  });

  // donut animation using shared value for sweep percentage
  const donutProgress = useSharedValue(0); // 0..1
  useEffect(() => {
    // animate donut fill from 0 to 1 each timeframe change
    donutProgress.value = 0;
    donutProgress.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) });
  }, [timeframe, donutProgress]);

  // compute segments for svg donut
  const donutSegments = useMemo(() => computeDonutSegments(categories, DONUT_RADIUS), [categories]);

  // handler for bar presses: show tooltip at position
  const onBarPress = (evt: { nativeEvent: { locationX: number; locationY: number } }, b: WeekEntry) => {
    const { locationX, locationY } = evt.nativeEvent;
    runOnJS(setTooltip)({
      visible: true,
      x: locationX,
      y: locationY,
      value: b.value,
      label: b.label,
    });
    // auto-hide after 2s
    setTimeout(() => setTooltip((s) => ({ ...s, visible: false })), 2000);
  };

  // measure bar container's absolute position to position tooltip properly
  const barContainerRef = useRef<View | null>(null);
  const [barContainerLayout, setBarContainerLayout] = useState<{ x: number; y: number } | null>(null);
  const onBarContainerLayout = (e: LayoutChangeEvent) => {
    const { x, y } = e.nativeEvent.layout;
    setBarContainerLayout({ x, y });
  };

  return (
    <SafeAreaView style={styles.page} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.topLeft} onPress={() => console.log("Back tapped")}>
          <MaterialIcons name="arrow-back-ios" size={20} color="#1C1C1E" />
        </TouchableOpacity>

        <Text style={styles.topTitle}>Reports & Analytics</Text>

        <View style={styles.topRight} />
      </View>

      {/* Segmented control */}
      <View style={styles.segmentWrap}>
        <View style={styles.segmentContainer}>
          {(["Week", "Month", "Year", "All"] as Timeframe[]).map((t) => {
            const isActive = t === timeframe;
            return (
              <TouchableOpacity
                key={t}
                style={[styles.segmentPill, isActive ? styles.segmentActive : undefined]}
                onPress={() => setTimeframe(t)}
                accessibilityRole="button"
              >
                <Text style={[styles.segmentText, isActive ? styles.segmentTextActive : undefined]}>
                  {t}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Bar Chart Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardSubtitle}>Spending ({dataset.rangeLabel})</Text>
              <Text style={styles.cardTitle}>{format(totalSpent)}</Text>
            </View>

            <View style={styles.cardMeta}>
              <Text style={styles.dateText}>{dataset.rangeLabel}</Text>
              <View style={styles.growthWrap}>
                <MaterialIcons name="arrow-upward" size={14} color="#10B981" />
                <Text style={styles.growthText}>+3.2%</Text>
              </View>
            </View>
          </View>

          <View
            style={styles.barContainer}
            ref={barContainerRef}
            onLayout={onBarContainerLayout}
            // accessible region for tooltips
          >
            {bars.map((w, idx) => {
              const isPeak = w.value === peak;
              const heightAnim = barHeights[w.id];

              return (
                <View key={w.id} style={styles.barColumn}>
                  <Pressable
                    onPress={(e) => {
                      // position tooltip relative to screen: we can use event location + container offsets
                      const ev = e as any;
                      const loc = ev.nativeEvent;
                      const absX = (barContainerLayout?.x ?? 0) + loc.locationX;
                      const absY = (barContainerLayout?.y ?? 0) + loc.locationY;
                      // show tooltip near the bar (use runOnJS)
                      runOnJS(setTooltip)({
                        visible: true,
                        x: absX,
                        y: absY - 40,
                        value: w.value,
                        label: w.label,
                      });
                      setTimeout(() => runOnJS(setTooltip)((s) => ({ ...s, visible: false })), 2000);
                    }}
                    style={styles.barPressArea}
                    android_ripple={{ color: "#00000006" }}
                  >
                    <Animated.View
                      style={[
                        styles.bar,
                        {
                          height: heightAnim ?? 6,
                          backgroundColor: isPeak ? "#0B69FF" : "#0B69FF55",
                        },
                      ]}
                    />
                  </Pressable>

                  <Text style={[styles.barLabel, isPeak && styles.barLabelActive]} numberOfLines={1}>
                    {w.label}
                  </Text>
                </View>
              );
            })}
          </View>

          {/* Tooltip overlay */}
          <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
            <Tooltip state={tooltip} />
          </View>
        </View>

        {/* Donut + Legend Card */}
        <View style={styles.card}>
          <Text style={styles.cardSubtitle}>Category Breakdown</Text>

          <View style={styles.pieRow}>
            {/* Donut (Svg) */}
            <View style={styles.donutWrap}>
              <Svg width={DONUT_SIZE} height={DONUT_SIZE} viewBox={`0 0 ${DONUT_SIZE} ${DONUT_SIZE}`}>
                {donutSegments.map((seg, i) => {
                  const circumference = 2 * Math.PI * DONUT_RADIUS;
                  // animate strokeDashoffset by multiplying offset by (1 - progress)
                  // We'll derive a quick progress using JS (since SVG doesn't animate by itself here).
                  // For simplicity: use the final offsets — we also animate the strokeDasharray via simple width scaling using opacity hints
                  return (
                    <Circle
                      key={`seg-${i}`}
                      cx={DONUT_SIZE / 2}
                      cy={DONUT_SIZE / 2}
                      r={DONUT_RADIUS}
                      stroke={seg.color}
                      strokeWidth={DONUT_STROKE}
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={`${seg.dash} ${circumference - seg.dash}`}
                      strokeDashoffset={seg.offset}
                      rotation={-90}
                      origin={`${DONUT_SIZE / 2}, ${DONUT_SIZE / 2}`}
                    />
                  );
                })}
              </Svg>

              <View style={styles.donutCenter}>
                <Text style={styles.donutSmall}>Total</Text>
                <Text style={styles.donutValue}>{format(totalCategories)}</Text>
              </View>
            </View>

            {/* Legend */}
            <View style={styles.legend}>
              {categories.map((c) => {
                const pct = Math.round((c.value / totalCategories) * 100);
                return (
                  <View key={c.id} style={styles.legendRow}>
                    <View style={[styles.legendDot, { backgroundColor: c.color }]} />
                    <Text style={styles.legendText}>{c.name}</Text>
                    <Text style={styles.legendPercent}>{pct}%</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        {/* Summary */}
        <View>
          <Text style={styles.summaryTitle}>Summary</Text>
          <Text style={styles.summaryText}>
            Your top spending category for this timeframe is{" "}
            <Text style={styles.summaryStrong}>
              {categories.reduce((a, b) => (a.value > b.value ? a : b)).name}
            </Text>
            . Adjust budgets or review transactions to reduce overspend.
          </Text>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>

      {/* CTA bar (sticky bottom) */}
      <View style={[styles.ctaWrap, { paddingBottom: 12 + insets.bottom }]}>
        <TouchableOpacity style={styles.ctaBtn} onPress={() => console.log("Export Report tapped")}>
          <MaterialIcons name="ios-share" size={18} color="#fff" />
          <Text style={styles.ctaText}>Export Report</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* ---------------------- Styles ---------------------- */
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F5F5F7",
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingTop: Platform.OS === "ios" ? 50 : 12,
    paddingBottom: 10,
  },

  topLeft: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  topRight: {
    width: 40,
  },

  topTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: "#1C1C1E",
  },

  /* segmented control */
  segmentWrap: {
    paddingHorizontal: 12,
    paddingBottom: 6,
  },

  segmentContainer: {
    flexDirection: "row",
    backgroundColor: "#E5E7EB",
    borderRadius: 14,
    overflow: "hidden",
  },

  segmentPill: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  segmentActive: {
    backgroundColor: "#0B69FF",
  },

  segmentText: {
    color: "#6B7280",
    fontSize: 13,
    fontWeight: "700",
  },

  segmentTextActive: {
    color: "#ffffff",
  },

  content: {
    paddingHorizontal: 12,
    paddingBottom: 120,
  },

  card: {
    marginBottom: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },

  cardSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "600",
  },

  cardTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1C1C1E",
  },

  cardMeta: {
    alignItems: "flex-end",
  },

  dateText: {
    color: "#6B7280",
    fontSize: 12,
  },

  growthWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  growthText: {
    color: "#10B981",
    fontWeight: "700",
    marginLeft: 4,
  },

  /* bar chart */
  barContainer: {
    height: CHART_HEIGHT,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    marginTop: 8,
  },

  barColumn: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 4,
    justifyContent: "flex-end",
  },

  barPressArea: {
    width: "100%",
    alignItems: "center",
  },

  bar: {
    width: Math.max(8, (WINDOW_WIDTH - 64) / (6 * 3)), // responsive-ish
    borderRadius: 6,
  },

  barLabel: {
    marginTop: 8,
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "600",
  },

  barLabelActive: {
    color: "#0B69FF",
    fontWeight: "800",
  },

  /* pie/legend */
  pieRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  donutWrap: {
    width: DONUT_SIZE,
    height: DONUT_SIZE,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  donutCenter: {
    position: "absolute",
    width: DONUT_SIZE,
    height: DONUT_SIZE,
    justifyContent: "center",
    alignItems: "center",
  },

  donutSmall: {
    fontSize: 12,
    color: "#6B7280",
  },

  donutValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1C1C1E",
  },

  legend: {
    flex: 1,
  },

  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 6,
  },

  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },

  legendText: {
    flex: 1,
    fontSize: 14,
    color: "#1C1C1E",
  },

  legendPercent: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1C1C1E",
  },

  /* summary */
  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },

  summaryText: {
    color: "#6B7280",
    lineHeight: 20,
  },

  summaryStrong: {
    fontWeight: "800",
    color: "#1C1C1E",
  },

  /* CTA */
  ctaWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 12,
    backgroundColor: "#F5F5F7",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E6E6E6",
  },

  ctaBtn: {
    width: "100%",
    height: 52,
    borderRadius: 14,
    backgroundColor: "#0B69FF",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
  },

  ctaText: {
    color: "#fff",
    fontWeight: "800",
    marginLeft: 8,
  },
});

/* Tooltip styles */
const tooltipStyles = StyleSheet.create({
  tooltip: {
    position: "absolute",
    backgroundColor: "#111827",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    minWidth: 72,
    alignItems: "center",
  },
  tooltipText: { color: "#fff", fontSize: 12, marginBottom: 2 },
  tooltipValue: { color: "#fff", fontWeight: "700", fontSize: 14 },
});
