import React, { useState, useEffect } from 'react';
import { View, Text, Modal, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useCart } from '../context/CartContext';
import { formatCurrency, CURRENCY_SYMBOLS } from '../utils/formatters';
import { Moon, DollarSign, Check } from 'lucide-react-native';

const PHP_BUDGET_PRESETS = [500, 1000, 2000, 3000, 5000];
const USD_BUDGET_PRESETS = [50, 100, 150, 200, 300];

export const BudgetModal = ({ visible, onClose }) => {
  const { budget, setBudget, currency, setCurrency, theme, setTheme, colors } = useCart();
  const [tempBudget, setTempBudget] = useState(budget.toString());

  const presets = currency === 'PHP' ? PHP_BUDGET_PRESETS : USD_BUDGET_PRESETS;
  const symbol = CURRENCY_SYMBOLS[currency] || '₱';

  useEffect(() => {
    if (visible) {
      setTempBudget(budget.toString());
    }
  }, [visible, budget]);

  const handleSave = () => {
    const parsed = parseFloat(tempBudget) || 0;
    if (parsed > 0) {
      setBudget(parsed);
    }
    onClose();
  };

  const handleSelectPreset = (val) => {
    setTempBudget(val.toString());
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modalCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>App & Budget Settings</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Configure your shopping budget scale, currency mode, and visual theme.
            </Text>

            {/* Currency Selector */}
            <Text style={[styles.sectionHeader, { color: colors.textMuted }]}>CURRENCY MODE</Text>
            <View style={styles.optionRow}>
              {[
                { code: 'PHP', name: 'PHP (₱)' },
                { code: 'USD', name: 'USD ($)' },
                { code: 'EUR', name: 'EUR (€)' },
              ].map((curr) => {
                const isActive = currency === curr.code;
                return (
                  <TouchableOpacity
                    key={curr.code}
                    style={[
                      styles.optionChip,
                      { backgroundColor: colors.inputBg, borderColor: colors.cardBorder },
                      isActive && { backgroundColor: colors.accent, borderColor: colors.accent },
                    ]}
                    onPress={() => {
                      setCurrency(curr.code);
                      if (curr.code === 'PHP' && budget < 200) setTempBudget('1000');
                      if (curr.code === 'USD' && budget > 500) setTempBudget('100');
                    }}
                  >
                    <Text
                      style={[
                        styles.optionChipText,
                        { color: colors.textSecondary },
                        isActive && { color: '#000000', fontWeight: '900' },
                      ]}
                    >
                      {curr.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Budget Presets */}
            <Text style={[styles.sectionHeader, { color: colors.textMuted }]}>
              BUDGET TARGET ({currency})
            </Text>
            <View style={styles.presetRow}>
              {presets.map((amount) => (
                <TouchableOpacity
                  key={amount}
                  style={[
                    styles.presetChip,
                    { backgroundColor: colors.inputBg, borderColor: colors.cardBorder },
                    tempBudget === amount.toString() && {
                      backgroundColor: colors.accent,
                      borderColor: colors.accent,
                    },
                  ]}
                  onPress={() => handleSelectPreset(amount)}
                >
                  <Text
                    style={[
                      styles.presetChipText,
                      { color: colors.textSecondary },
                      tempBudget === amount.toString() && { color: '#000000', fontWeight: '900' },
                    ]}
                  >
                    {symbol}{amount.toLocaleString()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Numeric Budget Input */}
            <View style={[styles.inputContainer, { backgroundColor: colors.inputBg, borderColor: colors.accent }]}>
              <Text style={[styles.currencySymbol, { color: colors.accent }]}>{symbol}</Text>
              <TextInput
                style={[styles.textInput, { color: colors.textPrimary }]}
                keyboardType="decimal-pad"
                value={tempBudget}
                onChangeText={setTempBudget}
                placeholder="1000.00"
                placeholderTextColor={colors.textMuted}
                selectTextOnFocus
              />
            </View>

            {/* AMOLED Dark Mode Toggle */}
            <Text style={[styles.sectionHeader, { color: colors.textMuted }]}>DISPLAY THEME</Text>
            <View style={styles.optionRow}>
              {[
                { key: 'amoled', label: 'AMOLED Black (#000)' },
                { key: 'slate', label: 'Slate Dark (#0F172A)' },
              ].map((t) => {
                const isActive = theme === t.key;
                return (
                  <TouchableOpacity
                    key={t.key}
                    style={[
                      styles.themeChip,
                      { backgroundColor: colors.inputBg, borderColor: colors.cardBorder },
                      isActive && { borderColor: colors.accent, backgroundColor: colors.accentBg },
                    ]}
                    onPress={() => setTheme(t.key)}
                  >
                    <Text
                      style={[
                        styles.themeChipText,
                        { color: colors.textSecondary },
                        isActive && { color: colors.accent, fontWeight: '900' },
                      ]}
                    >
                      {t.label}
                    </Text>
                    {isActive && <Check color={colors.accent} size={14} />}
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Action Buttons */}
            <View style={styles.btnRow}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: colors.inputBg }]}
                onPress={onClose}
              >
                <Text style={{ color: colors.textSecondary, fontWeight: '700' }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: colors.accent }]}
                onPress={handleSave}
              >
                <Text style={{ color: '#000000', fontWeight: '900' }}>Save Settings</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    maxHeight: '90%',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    marginBottom: 16,
    lineHeight: 18,
  },
  sectionHeader: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginTop: 8,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  optionChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  optionChipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  presetRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  presetChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  presetChipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    marginBottom: 16,
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: '900',
    marginRight: 6,
  },
  textInput: {
    flex: 1,
    height: 48,
    fontSize: 22,
    fontWeight: '900',
  },
  themeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
  },
  themeChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
    marginBottom: 10,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
});
