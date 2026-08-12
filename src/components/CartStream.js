import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import { Trash2, Plus, Minus, Receipt } from 'lucide-react-native';

export const CartStream = () => {
  const { items, updateQuantity, removeItem, currency, colors } = useCart();

  if (items.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: colors.bg }]}>
        <View style={[styles.emptyIconBg, { backgroundColor: colors.inputBg, borderColor: colors.cardBorder }]}>
          <Receipt color={colors.textMuted} size={36} />
        </View>
        <Text style={[styles.emptyTitle, { color: colors.textSecondary }]}>Cart is Empty</Text>
        <Text style={[styles.emptySub, { color: colors.textMuted }]}>
          Tap price on keypad and press <Text style={{ color: colors.success, fontWeight: '800' }}>+ ADD</Text> to track items.
        </Text>
      </View>
    );
  }

  const renderItem = ({ item, index }) => {
    return (
      <View style={[styles.itemRow, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        {/* Left: Index badge & price calculation */}
        <View style={styles.itemInfo}>
          <View style={[styles.indexBadge, { backgroundColor: colors.inputBg, borderColor: colors.cardBorder }]}>
            <Text style={[styles.indexBadgeText, { color: colors.textMuted }]}>#{items.length - index}</Text>
          </View>
          <View>
            <Text style={[styles.itemCalculation, { color: colors.textSecondary }]}>
              {item.quantity} × {formatCurrency(item.unitPrice, currency)}
            </Text>
            <Text style={[styles.itemTotal, { color: colors.textPrimary }]}>
              {formatCurrency(item.total, currency)}
            </Text>
          </View>
        </View>

        {/* Right: Quantity Stepper & Remove Icon */}
        <View style={styles.itemActions}>
          <View style={[styles.stepperContainer, { backgroundColor: colors.inputBg, borderColor: colors.cardBorder }]}>
            <TouchableOpacity
              style={styles.stepperBtn}
              onPress={() => updateQuantity(item.id, -1)}
              activeOpacity={0.7}
            >
              <Minus color={colors.textMuted} size={14} />
            </TouchableOpacity>

            <Text style={[styles.quantityText, { color: colors.textPrimary }]}>{item.quantity}</Text>

            <TouchableOpacity
              style={styles.stepperBtn}
              onPress={() => updateQuantity(item.id, 1)}
              activeOpacity={0.7}
            >
              <Plus color={colors.accent} size={14} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.deleteBtn, { backgroundColor: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.3)' }]}
            onPress={() => removeItem(item.id)}
            activeOpacity={0.7}
          >
            <Trash2 color={colors.danger} size={16} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.headerTitle, { color: colors.textMuted }]}>
          RECEIPT STREAM ({items.length})
        </Text>
        <Text style={[styles.headerSub, { color: colors.textMuted }]}>Latest at top</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  headerSub: {
    fontSize: 10,
    fontWeight: '600',
  },
  listContent: {
    gap: 8,
    paddingBottom: 24,
  },
  itemRow: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
  },
  itemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  indexBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  indexBadgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  itemCalculation: {
    fontSize: 12,
    fontWeight: '600',
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: '900',
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderWidth: 1,
  },
  stepperBtn: {
    padding: 6,
  },
  quantityText: {
    fontSize: 13,
    fontWeight: '800',
    minWidth: 18,
    textAlign: 'center',
  },
  deleteBtn: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    minHeight: 160,
  },
  emptyIconBg: {
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  emptySub: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 260,
  },
});
