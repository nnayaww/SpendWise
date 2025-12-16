import { MaterialIcons } from '@expo/vector-icons';
import { Link, Href } from 'expo-router';
import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Palette } from '@/constants/theme';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import { useBudgets } from '@/hooks/use-budgets';
import { useProfile } from '@/hooks/use-profile';
import { useCurrency } from '@/hooks/use-currency';

type QuickAction = {
  label: string;
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  href: Href;
};

type Transaction = {
  merchant: string;
  category: string;
  amount: number;
  date: string;
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
};

const quickActions: QuickAction[] = [
  { label: 'Budgets', icon: 'pie-chart', href: '/budget/screen' },
  { label: 'Scan Receipt', icon: 'document-scanner', href: '/screens/ScanReceiptScreen' },
  { label: 'Find Expense', icon: 'tune', href: '/screens/SearchFilterScreen' },
  { label: 'Reports', icon: 'insights', href: '/screens/ReportsScreen' },
];

const transactions: Transaction[] = [
  { merchant: 'Starbucks', category: 'Food & Drink', amount: -5.75, date: 'Today, 9:15 AM', icon: 'coffee' },
  { merchant: 'Amazon', category: 'Shopping', amount: -42.99, date: 'Yesterday', icon: 'shopping-cart' },
  { merchant: 'Shell', category: 'Transportation', amount: -55.12, date: 'Oct 26', icon: 'local-gas-station' },
  { merchant: 'Apple Services', category: 'Subscriptions', amount: -9.99, date: 'Oct 25', icon: 'subscriptions' },
];

export default function OverviewScreen() {
  const { paddedContainer } = useResponsiveLayout();
  const { monthlyBudgets, selectedMonth } = useBudgets();
  const { avatarUri } = useProfile();
  const currentMonthBudgets = monthlyBudgets[selectedMonth];
  const { format } = useCurrency();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={[styles.content, paddedContainer]}
        showsVerticalScrollIndicator={false}
      >
        <Link href="/screens/DashboardScreen" asChild>
          <Pressable style={styles.heroCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.welcomeLabel}>Good Morning</Text>
              <Text style={styles.welcomeTitle}>Nana Yaw</Text>
              <Text style={styles.welcomeSubtitle}>You are 12% under budget this week</Text>
            </View>

            <Image
              style={styles.avatar}
              source={{
                uri: avatarUri,
              }}
            />
          </Pressable>
        </Link>

        <View style={styles.balanceCard}>
          <View style={styles.balanceRow}>
            <View>
              <Text style={styles.balanceLabel}>Current balance</Text>
              <Text style={styles.balanceValue}>{format(4860.22)}</Text>
            </View>
            <View style={styles.pill}>
              <MaterialIcons name="north-east" size={16} color={Palette.success} />
              <Text style={styles.pillText}>+12.4%</Text>
            </View>
          </View>

          <View style={styles.balanceRow}>
            <View>
              <Text style={styles.balanceSubLabel}>Income this month</Text>
              <Text style={styles.balanceSubValue}>{format(5800)}</Text>
            </View>
            <View>
              <Text style={styles.balanceSubLabel}>Expenses</Text>
              <Text style={[styles.balanceSubValue, { color: Palette.danger }]}>{format(2460.5)}</Text>
            </View>
          </View>
        </View>

        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick actions</Text>
            <Text style={styles.sectionHelper}>Jump into common flows</Text>
          </View>

          <View style={styles.actionGrid}>
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href} asChild>
                <Pressable style={styles.actionCard}>
                  <View style={styles.actionIconBox}>
                    <MaterialIcons name={action.icon} size={22} color={Palette.primary} />
                  </View>
                  <Text style={styles.actionLabel}>{action.label}</Text>
                </Pressable>
              </Link>
            ))}
          </View>
        </View>

        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Budgets</Text>
            <Text style={styles.sectionHelper}>Track categories for {selectedMonth}</Text>
          </View>
          <View style={styles.cardStack}>
            {currentMonthBudgets?.categories?.length ? (
              currentMonthBudgets.categories.map((budget) => {
                const progress = budget.total === 0 ? 0 : Math.min(100, Math.round((budget.spent / budget.total) * 100));
                return (
                  <View key={budget.name} style={styles.budgetCard}>
                    <View style={styles.budgetHeader}>
                      <View style={styles.budgetIcon}>
                        <MaterialIcons name={budget.icon as React.ComponentProps<typeof MaterialIcons>['name']} size={20} color="#fff" />
                      </View>
                      <Text style={styles.budgetLabel}>{budget.name}</Text>
                      <Text style={styles.budgetValue}>
                        {format(budget.spent)} / {format(budget.total)}
                      </Text>
                    </View>
                    <View style={styles.progressTrack}>
                      <View style={[styles.progressFill, { width: `${progress}%` }]} />
                    </View>
                    <Text style={styles.budgetHelper}>{progress}% of your limit</Text>
                  </View>
                );
              })
            ) : (
              <Text style={styles.emptyBudgets}>No budgets yet for {selectedMonth}</Text>
            )}
          </View>
        </View>

        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Latest activity</Text>
            <Text style={styles.sectionHelper}>Updated hourly</Text>
          </View>
          <View style={styles.transactionsCard}>
            {transactions.map((tx) => (
              <View key={tx.merchant} style={styles.transactionRow}>
                <View style={styles.transactionIcon}>
                  <MaterialIcons name={tx.icon} size={22} color={Palette.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.transactionMerchant}>{tx.merchant}</Text>
                  <Text style={styles.transactionMeta}>{tx.category} • {tx.date}</Text>
                </View>
                <Text style={styles.transactionAmount}>{format(tx.amount)}</Text>
              </View>
            ))}
          </View>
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
    paddingBottom: 48,
    gap: 24,
  },
  heroCard: {
    backgroundColor: Palette.primary,
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  welcomeLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  welcomeSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  avatar: {
    height: 64,
    width: 64,
    borderRadius: 20,
  },
  balanceCard: {
    backgroundColor: Palette.cardLight,
    borderRadius: 20,
    padding: 20,
    gap: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    color: Palette.mutedLight,
    fontSize: 14,
    textTransform: 'uppercase',
  },
  balanceValue: {
    fontSize: 32,
    fontWeight: '700',
    color: Palette.textLight,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(22,163,74,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  pillText: {
    color: Palette.success,
    fontWeight: '600',
  },
  balanceSubLabel: {
    color: Palette.mutedLight,
    fontSize: 13,
  },
  balanceSubValue: {
    fontSize: 18,
    fontWeight: '600',
    color: Palette.textLight,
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
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    flexBasis: '48%',
    backgroundColor: Palette.cardLight,
    borderRadius: 18,
    padding: 16,
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  actionIconBox: {
    height: 44,
    width: 44,
    borderRadius: 14,
    backgroundColor: '#E6EEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Palette.textLight,
  },
  cardStack: {
    gap: 14,
  },
  budgetCard: {
    backgroundColor: Palette.cardLight,
    borderRadius: 18,
    padding: 16,
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  budgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  budgetIcon: {
    height: 44,
    width: 44,
    borderRadius: 14,
    backgroundColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  budgetLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Palette.textLight,
  },
  budgetValue: {
    fontWeight: '600',
    color: Palette.textLight,
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Palette.primary,
  },
  budgetHelper: {
    fontSize: 13,
    color: Palette.mutedLight,
  },
  emptyBudgets: {
    color: Palette.mutedLight,
    fontSize: 14,
  },
  transactionsCard: {
    backgroundColor: Palette.cardLight,
    borderRadius: 20,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(17,24,28,0.05)',
  },
  transactionIcon: {
    height: 46,
    width: 46,
    borderRadius: 16,
    backgroundColor: '#E6EEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionMerchant: {
    fontSize: 16,
    fontWeight: '600',
    color: Palette.textLight,
  },
  transactionMeta: {
    color: Palette.mutedLight,
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: Palette.textLight,
  },
});
