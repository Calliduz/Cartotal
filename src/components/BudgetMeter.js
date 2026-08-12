import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react-native';

export const BudgetMeter = ({ onOpenBudgetModal }) => {
  const { totalCartAmount, budget, remainingBudget, budgetStatus, budgetRatio, itemCount, currency, colors } = useCart();

  const pulseScale = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const progressPercent = Math.min(Math.max(budgetRatio * 100, 0), 100);

  // Micro-animation: Pulse scale on cart total update
  useEffect(() => {
    Animated.sequence([
      Animated.timing(pulseScale, {
        toValue: 1.05,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.spring(pulseScale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(progressAnim, {
      toValue: progressPercent,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [totalCartAmount, budget]);

  let statusColor = colors.success; // Emerald
  let statusBg = 'rgba(16, 185, 129, 0.15)';
  let StatusIcon = CheckCircle2;
  let statusText = `${formatCurrency(remainingBudget, currency)} left`;

  if (budgetStatus === 'warning') {
    statusColor = colors.warning; // Amber
    statusBg = 'rgba(245, 158, 11, 0.15)';
    StatusIcon = AlertTriangle;
    statusText = `${formatCurrency(remainingBudget, currency)} left (Near Budget!)`;
  } else if (budgetStatus === 'exceeded') {
    statusColor = colors.danger; // Red
    statusBg = 'rgba(239, 68, 68, 0.2)';
    StatusIcon = AlertCircle;
    statusText = `${formatCurrency(Math.abs(remainingBudget), currency)} OVER BUDGET!`;
  }

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      <View style={styles.topRow}>
        <Animated.View style={{ transform: [{ scale: pulseScale }] }}>
          <Text style={[styles.label, { color: colors.textMuted }]}>CURRENT CART TOTAL</Text>
          <Text style={[styles.totalAmount, { color: colors.accent }]}>
            {formatCurrency(totalCartAmount, currency)}
          </Text>
        </Animated.View>

        <TouchableOpacity
          style={[styles.budgetBox, { backgroundColor: colors.inputBg, borderColor: colors.cardBorder }]}
          onPress={onOpenBudgetModal}
          activeOpacity={0.8}
        >
          <Text style={[styles.budgetLabel, { color: colors.textMuted }]}>TARGET BUDGET</Text>
          <Text style={[styles.budgetAmount, { color: colors.textPrimary }]}>
            {formatCurrency(budget, currency)} ✎
          </Text>
        </TouchableOpacity>
      </View>

      {/* AMOLED Progress Bar Track */}
      <View style={[styles.progressBarTrack, { backgroundColor: colors.inputBg }]}>
        <View
          style={[
            styles.progressBarFill,
            {
              width: `${progressPercent}%`,
              backgroundColor: statusColor,
            },
          ]}
        />
      </View>

      {/* Status Footer */}
      <View style={styles.bottomRow}>
        <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
          <StatusIcon color={statusColor} size={14} />
          <Text style={[styles.statusBadgeText, { color: statusColor }]}>{statusText}</Text>
        </View>

        <Text style={[styles.itemCountText, { color: colors.textSecondary }]}>
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 6,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  label: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  totalAmount: {
    fontSize: 26,
    fontWeight: '900',
  },
  budgetBox: {
    alignItems: 'flex-end',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  budgetLabel: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  budgetAmount: {
    fontSize: 15,
    fontWeight: '800',
  },
  progressBarTrack: {
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 5,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  itemCountText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
