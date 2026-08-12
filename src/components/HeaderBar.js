import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Settings, Trash2 } from 'lucide-react-native';

export const HeaderBar = ({ onOpenBudgetModal }) => {
  const { colors, currency, clearCart } = useCart();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const confirmClear = () => {
    clearCart();
    setShowClearConfirm(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg, borderBottomColor: colors.cardBorder }]}>
      <View style={styles.brandRow}>
        <View style={styles.logoContainer}>
          <View style={[styles.logoIconBg, { backgroundColor: colors.accentBg }]}>
            <ShoppingBag color={colors.accent} size={18} />
          </View>
          <View>
            <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>Cartotal</Text>
            <Text style={[styles.currencyTag, { color: colors.accent }]}>{currency} MODE</Text>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            onPress={onOpenBudgetModal}
            activeOpacity={0.7}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Settings color={colors.textSecondary} size={18} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconBtnDanger}
            onPress={() => setShowClearConfirm(true)}
            activeOpacity={0.7}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Trash2 color={colors.danger} size={18} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Clear Confirmation Modal */}
      <Modal visible={showClearConfirm} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Clear Cart?</Text>
            <Text style={[styles.modalSub, { color: colors.textSecondary }]}>
              This will reset your current trip total and clear all logged entries.
            </Text>
            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: colors.inputBg }]}
                onPress={() => setShowClearConfirm(false)}
              >
                <Text style={{ color: colors.textSecondary, fontWeight: '600' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.confirmBtn, { backgroundColor: colors.danger }]}
                onPress={confirmClear}
              >
                <Text style={{ color: '#FFFFFF', fontWeight: '800' }}>Clear Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoIconBg: {
    padding: 6,
    borderRadius: 10,
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
    lineHeight: 20,
  },
  currencyTag: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  iconBtnDanger: {
    padding: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  modalSub: {
    fontSize: 13,
    marginBottom: 20,
    lineHeight: 18,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  confirmBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
});
