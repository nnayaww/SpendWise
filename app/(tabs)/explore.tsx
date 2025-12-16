import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Palette } from '@/constants/theme';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';

const insights = [
  {
    title: 'Spending dipped 8% week over week',
    detail: 'Transport costs were lower while groceries stayed flat.',
    icon: 'show-chart',
    tone: 'success',
  },
  {
    title: '3 recurring bills are due in the next 5 days',
    detail: 'Netflix, Adobe CC, and Gym membership',
    icon: 'schedule',
    tone: 'warning',
  },
  {
    title: 'Large receipt flagged for review',
    detail: '“Cresta Market” exceeds your $150 limit',
    icon: 'flag',
    tone: 'danger',
  },
];

const goals = [
  { label: 'Emergency Fund', progress: 62, amount: '$3,100 / $5,000' },
  { label: 'Travel', progress: 48, amount: '$960 / $2,000' },
  { label: 'Laptop Upgrade', progress: 25, amount: '$375 / $1,500' },
];

const tasks = [
  { title: 'Reconcile 2 receipts', icon: 'fact-check' },
  { title: 'Categorize October Uber rides', icon: 'local-taxi' },
  { title: 'Share report with accountant', icon: 'ios-share' },
];

export default function InsightsScreen() {
  const { paddedContainer } = useResponsiveLayout();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={[styles.content, paddedContainer]}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <Text style={styles.pageEyebrow}>Insights</Text>
          <Text style={styles.pageTitle}>Plan the next move</Text>
          <Text style={styles.pageSubtitle}>These are generated automatically every morning</Text>
        </View>

        <View style={styles.insightsStack}>
          {insights.map((item) => (
            <View key={item.title} style={[styles.insightCard, toneStyles[item.tone]]}>
              <MaterialIcons name={item.icon as any} size={24} color="#fff" />
              <View style={{ flex: 1 }}>
                <Text style={styles.insightTitle}>{item.title}</Text>
                <Text style={styles.insightDetail}>{item.detail}</Text>
              </View>
            </View>
          ))}
        </View>

        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Savings goals</Text>
            <Text style={styles.sectionHelper}>Auto-filled from your vaults</Text>
          </View>
          <View style={styles.goalList}>
            {goals.map((goal) => (
              <View key={goal.label} style={styles.goalCard}>
                <View style={styles.goalHeader}>
                  <Text style={styles.goalLabel}>{goal.label}</Text>
                  <Text style={styles.goalAmount}>{goal.amount}</Text>
                </View>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${goal.progress}%` }]} />
                </View>
                <Text style={styles.goalProgress}>{goal.progress}% funded</Text>
              </View>
            ))}
          </View>
        </View>

        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Tasks</Text>
            <Text style={styles.sectionHelper}>Keep operations tidy</Text>
          </View>
          <View style={styles.taskCard}>
            {tasks.map((task, index) => (
              <View
                key={task.title}
                style={[styles.taskRow, index < tasks.length - 1 && styles.taskDivider]}>
                <View style={styles.taskIcon}>
                  <MaterialIcons name={task.icon as any} size={20} color={Palette.primary} />
                </View>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <MaterialIcons name="chevron-right" size={20} color={Palette.mutedLight} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const toneStyles = StyleSheet.create({
  success: {
    backgroundColor: 'rgba(22,163,74,0.12)',
  },
  warning: {
    backgroundColor: 'rgba(245,158,11,0.12)',
  },
  danger: {
    backgroundColor: 'rgba(220,38,38,0.12)',
  },
});

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.backgroundLight,
  },
  content: {
    padding: 20,
    gap: 24,
    paddingBottom: 48,
  },
  pageEyebrow: {
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontSize: 12,
    color: Palette.mutedLight,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Palette.textLight,
    marginTop: 4,
  },
  pageSubtitle: {
    color: Palette.mutedLight,
    marginTop: 4,
  },
  insightsStack: {
    gap: 12,
  },
  insightCard: {
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-start',
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Palette.textLight,
  },
  insightDetail: {
    color: Palette.mutedLight,
    marginTop: 4,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Palette.textLight,
  },
  sectionHelper: {
    color: Palette.mutedLight,
    marginTop: 4,
  },
  goalList: {
    gap: 12,
  },
  goalCard: {
    backgroundColor: Palette.cardLight,
    borderRadius: 18,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
    gap: 8,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Palette.textLight,
  },
  goalAmount: {
    fontWeight: '600',
    color: Palette.textLight,
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: Palette.borderLight,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Palette.primary,
  },
  goalProgress: {
    fontSize: 13,
    color: Palette.mutedLight,
  },
  taskCard: {
    backgroundColor: Palette.cardLight,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 16,
  },
  taskDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Palette.borderLight,
  },
  taskIcon: {
    height: 40,
    width: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(11,105,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: Palette.textLight,
  },
});
