import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useWindowDimensions, Animated } from 'react-native';
import { useCart } from '../context/CartContext';
import { formatCurrency, CURRENCY_SYMBOLS } from '../utils/formatters';
import { Delete, Plus, Minus, RotateCcw } from 'lucide-react-native';

export const ExpressKeypad = () => {
  const { addItem, currency, colors, showToast } = useCart();
  const [priceInput, setPriceInput] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { height: screenHeight } = useWindowDimensions();

  const mathScaleAnim = useRef(new Animated.Value(1)).current;

  // Responsive button height calculation for compact vs tall screens
  const isCompactScreen = screenHeight < 700;
  const keyHeight = isCompactScreen ? 44 : 50;

  const currencySymbol = CURRENCY_SYMBOLS[currency] || '₱';

  const triggerMathPulse = () => {
    Animated.sequence([
      Animated.timing(mathScaleAnim, {
        toValue: 1.04,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(mathScaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  };

  useEffect(() => {
    triggerMathPulse();
  }, [priceInput, quantity]);

  const handleKeyPress = (val) => {
    if (val === 'DEL') {
      setPriceInput((prev) => prev.slice(0, -1));
      return;
    }
    if (val === 'CLR') {
      setPriceInput('');
      setQuantity(1);
      showToast('Price cleared', 'info');
      return;
    }

    if (val === '.') {
      if (priceInput.includes('.')) return;
      if (priceInput === '') {
        setPriceInput('0.');
        return;
      }
    }

    if (priceInput.length >= 8) return;
    setPriceInput((prev) => prev + val);
  };

  const handleQuickAddPrice = (amt) => {
    const current = parseFloat(priceInput) || 0;
    const updated = (current + amt).toString();
    setPriceInput(updated);
  };

  const handleStackQtyAdd = (delta) => {
    setQuantity((prev) => Math.min(99, prev + delta));
  };

  const handleStackQtySub = (delta) => {
    setQuantity((prev) => Math.max(1, prev - delta));
  };

  const handleResetQty = () => {
    setQuantity(1);
    showToast('Quantity reset to 1', 'info');
  };

  const numericPrice = parseFloat(priceInput) || 0;
  const computedTotal = Number((numericPrice * quantity).toFixed(2));

  const handleAddToCart = () => {
    if (numericPrice <= 0) return;
    const success = addItem(numericPrice, quantity);
    if (success) {
      setPriceInput('');
      setQuantity(1);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg, borderTopColor: colors.cardBorder }]}>
      {/* Expression Preview Card with Scale Micro-Animation */}
      <View style={[styles.displayCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        <View style={styles.displayTopRow}>
          <Text style={[styles.displayLabel, { color: colors.textMuted }]}>INPUT ITEM PRICE</Text>
          {numericPrice > 0 && (
            <TouchableOpacity
              onPress={() => handleKeyPress('CLR')}
              style={[styles.clearBadge, { backgroundColor: colors.inputBg }]}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={[styles.clearBadgeText, { color: colors.textSecondary }]}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>

        <Animated.View style={[styles.mathRow, { transform: [{ scale: mathScaleAnim }] }]}>
          <Text style={[styles.priceDisplayText, { color: colors.textPrimary }]}>
            {priceInput ? `${currencySymbol}${priceInput}` : `${currencySymbol}0.00`}
          </Text>
          <Text style={[styles.multiplySymbol, { color: colors.accent }]}>×</Text>
          <View style={[styles.quantityBadgeStatic, { backgroundColor: colors.accentBg }]}>
            <Text style={[styles.qtyBadgeNum, { color: colors.accent }]}>{quantity}</Text>
          </View>
          <Text style={[styles.equalsSymbol, { color: colors.textMuted }]}>=</Text>
          <Text style={[styles.computedTotalText, { color: colors.success }]}>
            {formatCurrency(computedTotal, currency)}
          </Text>
        </Animated.View>

        {/* Quick Price Add Chips */}
        <View style={styles.flatChipsRow}>
          {[20, 50, 100, 500].map((amt) => (
            <TouchableOpacity
              key={amt}
              style={[styles.flatChip, { backgroundColor: colors.inputBg, borderColor: colors.cardBorder }]}
              onPress={() => handleQuickAddPrice(amt)}
              activeOpacity={0.7}
              hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
            >
              <Text style={[styles.flatChipText, { color: colors.textSecondary }]}>
                +{currencySymbol}{amt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Static Fixed-Layout QTY Control Bar */}
      <View style={[styles.quantityControlBar, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        
        {/* Fixed Top Row: QTY Label, Static Stepper, Static Reset Button */}
        <View style={styles.qtyHeaderRow}>
          <Text style={[styles.qtyControlLabel, { color: colors.textMuted }]}>QUANTITY</Text>
          
          <View style={styles.qtyControlsGroup}>
            {/* Fixed Stepper */}
            <View style={[styles.stepperContainer, { backgroundColor: colors.inputBg, borderColor: colors.cardBorder }]}>
              <TouchableOpacity
                style={styles.stepperBtn}
                onPress={() => handleStackQtySub(1)}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              >
                <Minus color={colors.accent} size={13} />
              </TouchableOpacity>
              <Text style={[styles.stepperValText, { color: colors.textPrimary }]}>{quantity}</Text>
              <TouchableOpacity
                style={styles.stepperBtn}
                onPress={() => handleStackQtyAdd(1)}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              >
                <Plus color={colors.accent} size={13} />
              </TouchableOpacity>
            </View>

            {/* Static Always-Present Reset Button */}
            <TouchableOpacity
              style={[
                styles.staticResetBtn,
                { backgroundColor: colors.inputBg, borderColor: colors.cardBorder },
                quantity === 1 && { opacity: 0.5 },
              ]}
              onPress={handleResetQty}
              disabled={quantity === 1}
              activeOpacity={0.7}
            >
              <RotateCcw color={colors.textSecondary} size={11} style={{ marginRight: 3 }} />
              <Text style={[styles.staticResetText, { color: colors.textSecondary }]}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Fixed Bottom Row: Stacking Chips */}
        <View style={styles.stackChipsRow}>
          {[1, 2, 3, 5].map((addAmt) => (
            <TouchableOpacity
              key={`add-${addAmt}`}
              style={[styles.stackPill, { backgroundColor: colors.accentBg, borderColor: colors.accent }]}
              onPress={() => handleStackQtyAdd(addAmt)}
              activeOpacity={0.7}
            >
              <Text style={[styles.stackPillTextAdd, { color: colors.accent }]}>+{addAmt}</Text>
            </TouchableOpacity>
          ))}

          {[1, 2].map((subAmt) => (
            <TouchableOpacity
              key={`sub-${subAmt}`}
              style={[styles.stackPill, { backgroundColor: 'rgba(239, 68, 68, 0.15)', borderColor: colors.danger }]}
              onPress={() => handleStackQtySub(subAmt)}
              activeOpacity={0.7}
            >
              <Text style={[styles.stackPillTextSub, { color: colors.danger }]}>-{subAmt}</Text>
            </TouchableOpacity>
          ))}
        </View>

      </View>

      {/* Tactile Keypad */}
      <View style={styles.keypadGrid}>
        <View style={styles.keyRow}>
          {['1', '2', '3'].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.keyBtn, { height: keyHeight, backgroundColor: colors.card, borderColor: colors.cardBorder }]}
              onPress={() => handleKeyPress(num)}
              activeOpacity={0.5}
            >
              <Text style={[styles.keyText, { color: colors.textPrimary }]}>{num}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.keyBtn, { height: keyHeight, backgroundColor: colors.inputBg, borderColor: colors.cardBorder }]}
            onPress={() => handleKeyPress('DEL')}
            activeOpacity={0.5}
          >
            <Delete color={colors.textSecondary} size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.keyRow}>
          {['4', '5', '6'].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.keyBtn, { height: keyHeight, backgroundColor: colors.card, borderColor: colors.cardBorder }]}
              onPress={() => handleKeyPress(num)}
              activeOpacity={0.5}
            >
              <Text style={[styles.keyText, { color: colors.textPrimary }]}>{num}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.keyBtn, { height: keyHeight, backgroundColor: colors.inputBg, borderColor: colors.cardBorder }]}
            onPress={() => handleKeyPress('CLR')}
            activeOpacity={0.5}
          >
            <Text style={[styles.keyActionText, { color: colors.danger }]}>C</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keyRow}>
          {['7', '8', '9'].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.keyBtn, { height: keyHeight, backgroundColor: colors.card, borderColor: colors.cardBorder }]}
              onPress={() => handleKeyPress(num)}
              activeOpacity={0.5}
            >
              <Text style={[styles.keyText, { color: colors.textPrimary }]}>{num}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.keyBtn, { height: keyHeight, backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            onPress={() => handleKeyPress('.')}
            activeOpacity={0.5}
          >
            <Text style={[styles.keyText, { color: colors.textPrimary }]}>.</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keyRow}>
          <TouchableOpacity
            style={[styles.keyBtn, { height: keyHeight, backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            onPress={() => handleKeyPress('0')}
            activeOpacity={0.5}
          >
            <Text style={[styles.keyText, { color: colors.textPrimary }]}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.keyBtn, { height: keyHeight, backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            onPress={() => handleKeyPress('00')}
            activeOpacity={0.5}
          >
            <Text style={[styles.keyText, { color: colors.textPrimary }]}>00</Text>
          </TouchableOpacity>

          {/* Prominent High-Visibility + ADD TO CART Button */}
          <TouchableOpacity
            style={[
              styles.addCartBtn,
              { height: keyHeight, backgroundColor: colors.success },
              numericPrice <= 0 && { backgroundColor: colors.cardBorder, opacity: 0.6 },
            ]}
            disabled={numericPrice <= 0}
            onPress={handleAddToCart}
            activeOpacity={0.85}
          >
            <Plus color="#FFFFFF" size={22} style={styles.addCartIcon} />
            <Text style={styles.addCartText}>
              ADD {computedTotal > 0 ? formatCurrency(computedTotal, currency) : ''}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: 10,
    borderTopWidth: 1,
  },
  displayCard: {
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    marginBottom: 6,
  },
  displayTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  displayLabel: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  clearBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  clearBadgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  mathRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
    marginBottom: 6,
  },
  priceDisplayText: {
    fontSize: 24,
    fontWeight: '900',
  },
  multiplySymbol: {
    fontSize: 16,
    fontWeight: '900',
  },
  quantityBadgeStatic: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  qtyBadgeNum: {
    fontSize: 20,
    fontWeight: '900',
  },
  equalsSymbol: {
    fontSize: 16,
    fontWeight: '900',
  },
  computedTotalText: {
    fontSize: 24,
    fontWeight: '900',
  },
  flatChipsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  flatChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  flatChipText: {
    fontSize: 10,
    fontWeight: '800',
  },
  quantityControlBar: {
    flexDirection: 'column',
    gap: 6,
    marginBottom: 6,
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  qtyHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qtyControlLabel: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  qtyControlsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderWidth: 1,
  },
  stepperBtn: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  stepperValText: {
    fontSize: 13,
    fontWeight: '900',
    minWidth: 18,
    textAlign: 'center',
  },
  staticResetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  staticResetText: {
    fontSize: 10,
    fontWeight: '800',
  },
  stackChipsRow: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  stackPill: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 5,
    borderRadius: 7,
    borderWidth: 1,
  },
  stackPillTextAdd: {
    fontSize: 12,
    fontWeight: '900',
  },
  stackPillTextSub: {
    fontSize: 12,
    fontWeight: '900',
  },
  keypadGrid: {
    gap: 6,
  },
  keyRow: {
    flexDirection: 'row',
    gap: 6,
  },
  keyBtn: {
    flex: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  keyText: {
    fontSize: 22,
    fontWeight: '800',
  },
  keyActionText: {
    fontSize: 18,
    fontWeight: '900',
  },
  addCartBtn: {
    flex: 2,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    elevation: 3,
  },
  addCartIcon: {
    marginRight: 2,
  },
  addCartText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
});
